import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Hero from './Hero.jsx';

// The hero belongs to the rider view only; the admin page (#admin) goes straight to its tools.
function HeroSlot() {
  const [hash, setHash] = useState(location.hash);
  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);
  return hash === '#admin' ? null : <Hero />;
}

const mount = document.getElementById('hero');
if (mount) createRoot(mount).render(<HeroSlot />);
