import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import AuthButtons from './AuthButtons';

export default function Navbar({ variant = 'full' }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target) && menuOpen) {
        closeMenu();
      }
    };

    if (menuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [menuOpen]);

  if (variant === 'simple') {
    return (
      <nav className="navbar" ref={navRef}>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/dashboard" onClick={closeMenu}>Dashboard</Link></li>
          <li><Link to="/mission" onClick={closeMenu}>Mission</Link></li>
        </ul>
        <AuthButtons />
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    );
  }

  if (variant === 'tracking') {
    return (
      <nav className="navbar" role="navigation" aria-label="Main navigation" ref={navRef}>
        <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
          <li><Link to="/" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/live-tracking" aria-current="page" onClick={closeMenu}>Live Tracking</Link></li>
        </ul>
        <AuthButtons />
        <button 
          className={`hamburger ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </nav>
    );
  }

  // Full navbar (default)
  return (
    <nav className="navbar" ref={navRef}>
      <Link to="/" className="nav-brand">ULKAA</Link>
      <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
        <li><Link to="/live-tracking" onClick={closeMenu}>Live Tracking</Link></li>
        <li><Link to="/fun-zone" onClick={closeMenu}>Fun Zone</Link></li>
        <li><a href="/asteroid-launcher.html" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Impact Simulator</a></li>
        <li><a href="https://venerable-dango-dd74b9.netlify.app/" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Info-askAI</a></li>
        <li><Link to="/eyes-on-solar-system" onClick={closeMenu}>Explore Solar System</Link></li>
      </ul>
      <AuthButtons />
      <button 
        className={`hamburger ${menuOpen ? 'active' : ''}`}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>
    </nav>
  );
}
