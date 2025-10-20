import React from 'react';

interface ToastProps {
  message: string;
}

const Toast = ({ message }: ToastProps) => {
  if (!message) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 animate-fade-in-up">
      <div className="bg-slate-900/80 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-full shadow-lg">
        {message}
      </div>
    </div>
  );
};

export default Toast;