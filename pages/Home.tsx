import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Feather } from 'lucide-react';
import { STATIC_TAMIL_POEMS, STATIC_ENGLISH_POEMS } from '../constants';
import { PoemCard } from '../components/PoemCard';

export const Home: React.FC = () => {
  // Featured poems: 2 Tamil, 1 English
  const featuredPoems = [STATIC_TAMIL_POEMS[0], STATIC_ENGLISH_POEMS[0], STATIC_TAMIL_POEMS[1]];

  return (
    <div className="space-y-20 pb-12">
      {/* Hero Section */}
      <section className="relative rounded-[2.5rem] overflow-hidden bg-primary-600 text-white shadow-2xl mx-2 md:mx-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-600 to-purple-800"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="relative px-6 py-20 sm:px-12 sm:py-32 flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="p-4 bg-white/10 rounded-2xl mb-8 backdrop-blur-md shadow-inner border border-white/20">
            <Feather size={60} className="text-white" />
          </div>
          
          <h1
              className="text-4xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
              style={{ fontFamily: "'Arial Unicode MS', sans-serif" }}
            >
              குருதிக்{" "}
              <span
                style={{
                  color: "red",
                  WebkitTextStroke: "0.0000px white"
                }}
              >
                கவி
              </span>
            </h1>

          <p className="text-lg md:text-2xl text-primary-100 mb-10 leading-relaxed max-w-2xl font-light">
            Poetry Of Blood
          </p>
          <div className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto">
            <Link 
              to="/tamil-poems" 
              className="px-8 py-4 bg-white text-primary-600 rounded-2xl font-bold hover:bg-gray-50 transition-all hover:scale-105 shadow-xl flex items-center justify-center gap-2"
            >
              Read Tamil Poems
            </Link>
            <Link 
              to="/english-poems" 
              className="px-8 py-4 bg-primary-800/40 backdrop-blur-md border border-primary-400/30 text-white rounded-2xl font-bold hover:bg-primary-800/60 transition-all hover:scale-105 flex items-center justify-center gap-2"
            >
              Read English Poems
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section>
        <div className="flex justify-between items-end mb-10 px-2">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Featured Verses</h2>
            <p className="text-gray-500 dark:text-gray-400">Selections for your daily inspiration</p>
          </div>
          <Link to="/tamil-poems" className="hidden sm:flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-700 font-semibold transition-colors">
            View all <ArrowRight size={18} className="ml-1" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {featuredPoems.map((poem) => (
            <PoemCard key={poem.id} poem={poem} />
          ))}
        </div>
        
        <div className="mt-8 text-center sm:hidden">
           <Link to="/tamil-poems" className="text-primary-600 dark:text-primary-400 font-bold text-lg">View Library</Link>
        </div>
      </section>

      {/* Categories Links */}
      <section className="grid md:grid-cols-2 gap-6 md:gap-8">
        <Link to="/tamil-poems" className="group relative overflow-hidden rounded-[2rem] p-10 bg-gradient-to-br from-orange-50 to-white dark:from-gray-800 dark:to-gray-900 border border-orange-100 dark:border-gray-700 transition-all hover:shadow-xl hover:border-orange-200">
           <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
             <span className="text-9xl font-tamil font-bold text-orange-900 dark:text-orange-500">அ</span>
           </div>
           <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-orange-600 transition-colors">கிருக்கல்(கள்)</h3>
           <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg"> நான் ஒரு எழுதப்படாத காதல் கவிதை.</p>
           <span className="text-orange-600 dark:text-orange-400 font-bold flex items-center gap-2">Start Reading <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/></span>
        </Link>
        
        <Link to="/english-poems" className="group relative overflow-hidden rounded-[2rem] p-10 bg-gradient-to-br from-blue-50 to-white dark:from-gray-800 dark:to-gray-900 border border-blue-100 dark:border-gray-700 transition-all hover:shadow-xl hover:border-blue-200">
           <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
             <span className="text-9xl font-serif font-bold text-blue-900 dark:text-blue-500">A</span>
           </div>
           <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 transition-colors">English Verse</h3>
           <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg">Explore contemporary thoughts and classic rhymes.</p>
           <span className="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-2">Start Reading <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/></span>
        </Link>
      </section>
    </div>
  );
};