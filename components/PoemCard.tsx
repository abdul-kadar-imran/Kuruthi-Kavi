
import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { Poem } from '../types';

interface PoemCardProps {
  poem: Poem;
}

export const PoemCard: React.FC<PoemCardProps> = ({ poem }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const textToCopy = `${poem.title}\n\n${poem.content}`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 h-full flex flex-col">
      {/* Title */}
      <div className="mb-6 pr-8">
        <h3 className={`text-2xl font-bold text-gray-900 dark:text-white mb-2 leading-tight ${poem.language === 'tamil' ? 'font-tamil' : ''}`}>
          {poem.title}
        </h3>
      </div>

      {/* Content */}
      <div className={`text-gray-700 dark:text-gray-300 leading-loose text-lg whitespace-pre-line flex-grow ${poem.language === 'tamil' ? 'font-tamil' : ''}`}>
        {poem.content}
      </div>

      {/* Copy Button (Absolute positioned top-right) */}
      <button 
        onClick={handleCopy}
        className="absolute top-6 right-6 p-2 rounded-full bg-gray-50 dark:bg-gray-700/50 text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-all duration-200 opacity-0 group-hover:opacity-100 focus:opacity-100"
        title="Copy to clipboard"
        aria-label="Copy text"
      >
        {copied ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
      </button>

      {/* Language Badge (Subtle at bottom) */}
      <div className="mt-6 pt-4 border-t border-gray-50 dark:border-gray-700/50 flex justify-end">
         <span className={`text-xs font-semibold px-2 py-1 rounded-md ${
             poem.language === 'tamil' 
             ? 'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400' 
             : 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
         }`}>
           {poem.language === 'tamil' ? 'தமிழ்' : 'English'}
         </span>
      </div>
    </div>
  );
};
