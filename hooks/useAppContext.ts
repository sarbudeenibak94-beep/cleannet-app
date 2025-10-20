// src/components/hooks/useAppContext.ts
import { useContext } from 'react';
// --- THIS IS THE FIX ---
// Go up two directories to find App.tsx in the src/ folder
import { AppContext } from '../App'; 

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppContext.Provider');
  }
  return context;
};