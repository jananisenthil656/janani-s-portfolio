import { useState } from 'react';
import { navLinks, profile } from '../data/portfolio.js';
import { Link, pathFor, useRouter } from '../router.jsx';
import Icon from './Icon.jsx';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { path } = useRouter();
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={close} aria-label={`${profile.name} — back to home`}>
          <span className="logo-mark" aria-hidden="true">JS</span>
          <span>{profile.name}</span>
        </Link>
        <button className="nav-toggle" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} size={24} />
        </button>
        <nav id="nav-links" className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
          {navLinks.map((l) => {
            const active = path === pathFor(l.id);
            return (
              <Link key={l.id} to={pathFor(l.id)} onClick={close} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined}>
                {l.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
