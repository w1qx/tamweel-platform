import { useState, useEffect } from 'react';
import Home from './pages/Home';
import SiteLoader from './components/SiteLoader';
import { OpticalBezel } from './components/ui/optical-bezel';
import Login from './pages/Login';
import Register from './pages/Register';
import Toaster from './components/ui/toast';
import './index.css';

function App() {
  const [currentHash, setCurrentHash] = useState(window.location.hash);

  useEffect(() => {
    const handleHashChange = () => setCurrentHash(window.location.hash);
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  if (currentHash === '#login') {
    return (
      <div dir="rtl" lang="ar">
        <Toaster />
        <Login />
      </div>
    );
  }

  if (currentHash === '#register') {
    return (
      <div dir="rtl" lang="ar">
        <Toaster />
        <Register />
      </div>
    );
  }

  return (
    <div dir="rtl" lang="ar">
      <Toaster />
      <OpticalBezel />
      <SiteLoader />
      <Home />
    </div>
  );
}

export default App;
