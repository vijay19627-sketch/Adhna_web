import { useEffect, useState } from 'react';
import './LogoIntro.css';

export default function LogoIntro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      setVisible(false);
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timeoutId);
  }, []);

  if (!visible) return null;

  return (
    <div className="logo-intro" role="status" aria-label="ADHNA GROUP PVT LTD">
      <img className="logo-intro__symbol" src="/adhna-symbol.png" alt="ADHNA logo symbol" />
    </div>
  );
}