// src/components/Loader.tsx

import React from 'react';

const Loader = ({ size = '8' }: { size?: string }) => (
  <div className="flex justify-center items-center p-8">
    <div
      className={`w-${size} h-${size} border-4 border-slate-500 border-t-primary rounded-full animate-spin`}
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </div>
  </div>
);

export default Loader;