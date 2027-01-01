import { useEffect, useState } from 'react';
import './LogoIntro.css';

export default function LogoIntro() {
  const [visible, setVisible] = useState(() => {
    try {
      return window.sessionStorage.getItem('adhna-logo-intro-played') !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return undefined;
    try {
      window.sessionStorage.setItem('adhna-logo-intro-played', '1');
    } catch {
      // The intro still completes normally when browser storage is unavailable.
    }
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisible(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setVisible(false), 1750);
    return () => window.clearTimeout(timeoutId);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="logo-intro" role="status" aria-label="ADHNA GROUP PVT LTD">
      <div className="logo-intro__lockup">
        <img
          className="logo-intro__symbol"
          src="/adhna-logo.webp"
          alt="Adhna logo"
        />
        <span className="logo-intro__name">ADHNA</span>
        <span className="logo-intro__subtitle">GROUP PVT LTD</span>
      </div>
    </div>
  );
}
