
import React, { useState } from 'react';
import { BOOKS_COLLECTION } from '../constants';
import { Book } from '../types';
import { BookReader } from '../components/BookReader';
import { Book as BookIcon } from 'lucide-react';

export const Books: React.FC = () => {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  // If a book is selected, show the reader view
  if (selectedBook) {
    return <BookReader book={selectedBook} onBack={() => setSelectedBook(null)} />;
  }

  // Otherwise, show the bookshelf
  return (
    <div className="max-w-6xl mx-auto px-2">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">The Library</h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">Select a collection to begin reading.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {BOOKS_COLLECTION.map((book) => (
          <div 
            key={book.id}
            onClick={() => setSelectedBook(book)}
            className="group cursor-pointer perspective-1000"
          >
            {/* Book Cover Container */}
            <div className="relative aspect-[2/3] rounded-r-2xl rounded-l-md shadow-xl transition-all duration-500 transform group-hover:-translate-y-4 group-hover:shadow-2xl overflow-hidden bg-gray-200 dark:bg-gray-800">
              
              {/* Cover Image */}
              <img 
                src={book.coverImage} 
                alt={book.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Gradient Overlay for Text Readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90"></div>

              {/* Book Info on Cover */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="text-2xl font-bold leading-tight mb-2">{book.title}</h3>
                <p className="text-sm font-medium opacity-90 mb-4">by {book.author}</p>
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-primary-300">
                  <BookIcon size={14} /> Read Collection
                </div>
              </div>
            </div>
            
            {/* Shadow/Shelf Effect */}
            <div className="mt-6 text-center md:hidden">
                <p className="text-sm text-gray-500">Tap to open</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
