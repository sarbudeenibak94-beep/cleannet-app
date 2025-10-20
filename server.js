// server.js (ESM Version with Proxy)

import express from 'express';
import cors from 'cors';
import axios from 'axios';
import { URL } from 'url';

const app = express();
const PORT = 3001;

// --- MIDDLEWARE ---
// Use a broad CORS policy for the entire app. This will handle preflight requests.
app.use(cors({ origin: '*' })); 
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// --- IN-MEMORY DATABASE (for simulation purposes) ---
const DNS_PROVIDERS = [
    { id: 'cleannet', name: 'CleanNet DNS', details: 'Blocks ads and trackers.' },
    { id: 'cloudflare', name: 'Cloudflare DNS', details: '1.1.1.1 for Families' },
    { id: 'google', name: 'Google DNS', details: 'Standard 8.8.8.8 DNS.' },
    { id: 'quad9', name: 'Quad9', details: 'Blocks malicious domains.' },
];
const PREDEFINED_BLOCKLISTS = [
    { id: 1, name: 'Ad-blocking', description: 'Blocks most advertisements.', enabled: true, count: 120394 },
    { id: 2, name: 'Anti-tracking', description: 'Prevents online trackers.', enabled: true, count: 89341 },
    { id: 3, name: 'Malware protection', description: 'Blocks known malware sites.', enabled: false, count: 50291 },
    { id: 4, name: 'Social media filters', description: 'Blocks social media trackers.', enabled: false, count: 23456 },
];
let settings = {
  isProtectionOn: true,
  dnsProvider: DNS_PROVIDERS[0],
  blocklists: PREDEFINED_BLOCKLISTS,
  customDomains: ['example-tracker.com', 'ads-r-us.com'],
  isDoHEnabled: false,
  isDoTEnabled: false,
};
let browsingHistory = [
    { id: 1, url: 'https://www.google.com', timestamp: new Date(Date.now() - 60000 * 5).toISOString() },
    { id: 2, url: 'https://www.github.com', timestamp: new Date(Date.now() - 60000 * 2).toISOString() }
];
let nextHistoryId = 3;
let stats = {
  totalQueries: 28301,
  queriesBlocked: 4102,
  trackersBlocked: 1987,
  malwareBlocked: 23,
  queriesToday: [
    { name: '12h ago', queries: 210, blocked: 30 }, { name: '10h ago', queries: 250, blocked: 35 },
    { name: '8h ago', queries: 320, blocked: 45 }, { name: '6h ago', queries: 410, blocked: 60 },
    { name: '4h ago', queries: 550, blocked: 80 }, { name: '2h ago', queries: 620, blocked: 95 },
    { name: 'Now', queries: 310, blocked: 40 },
  ]
};

// --- ROBUST PROXY ROUTE ---
app.use('/proxy', async (req, res) => {
    const { url } = req.query;
    if (!url || typeof url !== 'string') {
        return res.status(400).send('URL query parameter is required.');
    }

    try {
        const response = await axios({
            method: req.method,
            url: url,
            data: req.body,
            responseType: 'arraybuffer',
            validateStatus: () => true,
            headers: {
                ...req.headers,
                host: new URL(url).host,
                'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
            },
        });

        // --- FINAL FIX IS HERE ---
        // Clean and set headers first. This is crucial.
        const cleanedHeaders = response.headers;
        delete cleanedHeaders['x-frame-options'];
        delete cleanedHeaders['content-security-policy'];
        res.set(cleanedHeaders);
        res.status(response.status);

        const contentType = response.headers['content-type'] || '';

        // Only modify HTML content.
        if (contentType.includes('text/html')) {
            const pageUrl = new URL(url);
            const origin = pageUrl.origin;
            let html = Buffer.from(response.data).toString('utf-8');

            const scriptInjection = `
              <script>
                // Prevent security errors
                history.pushState = ()=>{}; history.replaceState = ()=>{};
                const resolveUrl = (url) => new URL(url, '${origin}').toString();
                const proxyUrl = (url) => \`/proxy?url=\${encodeURIComponent(url)}\`;
                
                // Monkey-patch network requests
                const originalOpen = XMLHttpRequest.prototype.open;
                XMLHttpRequest.prototype.open = function(method, url, ...args) {
                    return originalOpen.apply(this, [method, proxyUrl(resolveUrl(url.toString())), ...args]);
                };
                const originalFetch = window.fetch;
                window.fetch = (res, opts) => originalFetch(proxyUrl(resolveUrl(res instanceof Request ? res.url : res)), opts);
              </script>
            `;
            const baseTag = `<base href="${origin}">`;

            if (html.includes('<head>')) {
                html = html.replace(/(<head[^>]*>)/i, `$1${baseTag}${scriptInjection}`);
            } else {
                html = `<head>${baseTag}${scriptInjection}</head>${html}`;
            }
            res.send(html);
        } else {
            // For all other content types (CSS, JS, images, etc.), send the data directly.
            res.send(response.data);
        }

    } catch (error) {
        console.error(`[Proxy] Critical Error:`, error.message);
        res.status(500).send(`Proxy failed: ${error.message}`);
    }
});


// --- API ROUTES ---
app.get('/api/settings', (req, res) => res.json(settings));
app.post('/api/settings', (req, res) => {
  settings = { ...settings, ...req.body };
  res.status(200).json({ message: 'Settings updated successfully', settings });
});
app.get('/api/history', (req, res) => {
  const sortedHistory = [...browsingHistory].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  res.json(sortedHistory);
});
app.post('/api/history', (req, res) => {
  const { url } = req.body;
  if (!url) return res.status(400).send('URL is required.');
  const newEntry = { id: nextHistoryId++, url, timestamp: new Date().toISOString() };
  browsingHistory.push(newEntry);
  res.status(201).json(newEntry);
});
app.delete('/api/history', (req, res) => {
  browsingHistory = [];
  res.status(200).json({ message: 'History cleared successfully' });
});
app.get('/api/stats', (req, res) => {
  const liveQueriesBlocked = stats.queriesBlocked + Math.floor(Math.random() * 100);
  const liveTotalQueries = stats.totalQueries + Math.floor(Math.random() * 500);
  res.json({
    ...stats,
    queriesBlocked: liveQueriesBlocked,
    totalQueries: liveTotalQueries,
    percentageBlocked: Math.round((liveQueriesBlocked / liveTotalQueries) * 100)
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server is running at http://localhost:${PORT}`);
});