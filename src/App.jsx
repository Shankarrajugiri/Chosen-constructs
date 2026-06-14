import React, { useEffect, useState } from 'react';
import './App.css';
import Header from './components/Header';
import Home from './components/Home';
import Services from './components/Services';
import Projects from './components/Projects';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import PageLoader from './components/PageLoader';
import CallBar from './components/CallBar';
import CustomCursor from './components/CustomCursor';
import companyInfo from './config/companyInfo';

function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.title = companyInfo.seo.title;

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    setMeta('description', companyInfo.seo.description);
    setMeta('keywords', companyInfo.seo.keywords);
    setMeta('theme-color', companyInfo.seo.themeColor);
  }, []);

  return (
    <div className="App">
      <CustomCursor />
      {!loaded && <PageLoader onDone={() => setLoaded(true)} />}
      <Header />
      <Home />
      <Services />
      <Projects />
      <Footer />
      <WhatsAppButton />
      <CallBar />
    </div>
  );
}

export default App;
