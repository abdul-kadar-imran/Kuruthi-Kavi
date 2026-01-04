
import React, { useState } from 'react';
import { ArrowLeft, BookOpen, Copy, Check } from 'lucide-react';
import { Book, Poem } from '../types';

interface BookReaderProps {
  book: Book;
  onBack: () => void;
}

export const BookReader: React.FC<BookReaderProps> = ({ book, onBack }) => {
  return (
    <div className="animate-fade-in">
      <button 
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 font-medium transition-colors"
      >
        <ArrowLeft size={20} /> Back to Shelf
      </button>

      {/* Book Container */}
      <div className="bg-white dark:bg-zinc-900 rounded-[2.5rem] shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden relative min-h-[800px]">
        
        {/* Spine Effect (Reddish gradient for dark theme) */}
        <div className="absolute top-0 bottom-0 left-0 w-3 md:w-5 bg-gradient-to-r from-gray-200 to-white dark:from-red-950 dark:to-zinc-900 z-10 border-r border-gray-200 dark:border-gray-800"></div>

        {/* Content Area */}
        <div className="p-8 md:p-16 pl-10 md:pl-24">
          
          {/* Header Section */}
          <div className="flex flex-col md:flex-row gap-8 items-start mb-16 border-b border-gray-100 dark:border-gray-800 pb-10">
             {/* Small Cover Preview */}
             <div className="w-32 h-48 rounded-r-lg shadow-lg overflow-hidden flex-shrink-0 hidden md:block border-l border-gray-500/20">
               <img src={book.coverImage} alt={book.title} className="w-full h-full object-cover" />
             </div>
             
             <div className="flex-grow">
                <div className="flex items-center gap-4 text-primary-600 dark:text-primary-500 mb-2">
                  <BookOpen size={24} />
                  <span className="font-bold tracking-wide uppercase text-sm">Now Reading</span>
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-2">{book.title}</h1>
                <p className="text-xl text-gray-500 dark:text-gray-400 italic">by {book.author}</p>
             </div>
          </div>

          {/* Poems List (Reusable Logic) */}
          <div className="space-y-24">
            {book.poems.map((poem, index) => (
              <BookPoemItem key={poem.id} poem={poem} />
            ))}
          </div>

          <div className="mt-24 pt-10 border-t border-gray-100 dark:border-gray-800 text-center">
             <p className="text-gray-400 italic">~ End of {book.title} ~</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Reusable Inner Component for individual poems (Simplified)
const BookPoemItem: React.FC<{ poem: Poem }> = ({ poem }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    // Only copy content since title is empty/hidden
    const textToCopy = poem.content;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group transition-all duration-300 pl-4 border-l-2 border-transparent hover:border-primary-500/30">
      
      {/* Copy Button - Positioned nicely relative to content */}
      <div className="absolute -right-2 top-0">
        <button 
          onClick={handleCopy}
          className="p-2 rounded-full text-gray-300 dark:text-gray-600 hover:bg-gray-100 dark:hover:bg-zinc-800 hover:text-primary-600 dark:hover:text-primary-400 transition-colors opacity-0 group-hover:opacity-100"
          title="Copy poem"
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
        </button>
      </div>

      {/* Poem Content - Explicitly White in Dark Mode */}
      <div className={`text-xl md:text-2xl leading-loose text-gray-800 dark:text-white whitespace-pre-line ${poem.language === 'tamil' ? 'font-tamil' : ''}`}>
        {poem.content}
      </div>
    </div>
  );
};
