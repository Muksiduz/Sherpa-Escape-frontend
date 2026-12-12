import React from 'react';
import { Compass } from 'lucide-react';

export const Loader = ({ message = 'Loading expedition data...', fullScreen = false }) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-10 space-y-5">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 rounded-full border border-teal-400/20 border-t-teal-300 animate-spin" />
        <Compass className="w-7 h-7 text-teal-300 absolute" />
      </div>
      <p className="text-[10px] font-mono uppercase tracking-[0.3em] text-white/60">
        {message}
      </p>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#07111c]/95 backdrop-blur-md">
        {content}
      </div>
    );
  }

  return content;
};

export default Loader;
