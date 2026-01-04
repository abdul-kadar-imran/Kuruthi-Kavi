import React from 'react';
import { Mail, Send, Instagram } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto text-center"> 
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
          Get in Touch
        </h1>
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          We'd love to hear from fellow poetry enthusiasts.
        </p>
      </div>

      {/* Changed to flex for perfect centering */}
      <div className="flex flex-col items-center justify-center bg-white dark:bg-gray-800 p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100 dark:border-gray-700 text-center">
        
        <div className="space-y-8 flex flex-col justify-center items-center text-center">
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Connect with us
            </h3>

            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-8">
              Reach out to us directly through our social Media.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <a 
              href="https://www.instagram.com/kuruthi_kavi/?hl=en"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-pink-50 dark:bg-pink-900/20 rounded-2xl text-pink-600 dark:text-pink-400 
                         hover:bg-pink-100 dark:hover:bg-pink-900/30 transition-all transform hover:scale-110"
              aria-label="Instagram"
            >
              <Instagram size={40} strokeWidth={1.5} />
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};