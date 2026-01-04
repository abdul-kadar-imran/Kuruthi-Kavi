

import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { PoemFeed } from './pages/PoemFeed';
import { Books } from './pages/Books';
import { Contact } from './pages/Contact';
import { STATIC_TAMIL_POEMS, STATIC_ENGLISH_POEMS } from './constants';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route 
           path="/tamil-poems"
            element={
              <PoemFeed
                title="கிருக்கல்(கள்)"
                subtitle="நான் ஒரு எழுதப்படாத காதல் கவிதை"
                initialPoems={STATIC_TAMIL_POEMS}
                isTamil={true}
              />
            }

          />
          <Route 
            path="/english-poems" 
            element={
              <PoemFeed 
                title="English Poems" 
                subtitle="Verses from around the globe."
                initialPoems={STATIC_ENGLISH_POEMS} 
              />
            } 
          />
          <Route path="/books" element={<Books />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;