import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Hero from './Hero.jsx';

// The hero belongs to the rider view only; the admin page (#admin) goes straight to its tools.
// The timetable marks <html> with "has-trip" while it shows the live tracker; the hero follows that.
const root = document.documentElement;
function HeroSlot() {
  const [hash, setHash] = useState(location.hash);
  const [tracking, setTracking] = useState(root.classList.contains('has-trip'));
  useEffect(() => {
    const onHash = () => setHash(location.hash);
    addEventListener('hashchange', onHash);
    const mo = new MutationObserver(() => setTracking(root.classList.contains('has-trip')));
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    setTracking(root.classList.contains('has-trip'));   // a trip may have started before this effect ran
    return () => { removeEventListener('hashchange', onHash); mo.disconnect(); };
  }, []);
  return hash === '#admin' ? null : <Hero tracking={tracking} />;
}

const mount = document.getElementById('hero');
if (mount) createRoot(mount).render(<HeroSlot />);
