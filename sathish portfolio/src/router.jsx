import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { navLinks } from './data/portfolio.js';

// Lightweight client-side router built on the History API.
// Each nav item has its own real URL (/, /about, /skills …), so the browser's
// back/forward buttons work and any page can be opened directly.

const RouterContext = createContext({ path: '/', navigate: () => {} });

const normalize = (p) => {
  const clean = p.replace(/\/+$/, '').toLowerCase();
  return clean === '' ? '/' : clean;
};

export const pathFor = (id) => (id === 'home' ? '/' : `/${id}`);

const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'instant' });

export function Router({ children }) {
  const [path, setPath] = useState(() => normalize(window.location.pathname));

  // Keep old in-page links such as "/#about" working by sending them to /about.
  useEffect(() => {
    const redirectLegacyHash = () => {
      const id = window.location.hash.slice(1);
      if (normalize(window.location.pathname) === '/' && id !== 'home' && navLinks.some((l) => l.id === id)) {
        window.history.replaceState({}, '', pathFor(id));
        setPath(pathFor(id));
      }
    };
    redirectLegacyHash();
    window.addEventListener('hashchange', redirectLegacyHash);
    return () => window.removeEventListener('hashchange', redirectLegacyHash);
  }, []);

  // Browser back / forward.
  useEffect(() => {
    const onPop = () => setPath(normalize(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  // Every page change starts at the top of the new page.
  useEffect(() => { scrollTop(); }, [path]);

  const navigate = useCallback((to, { replace = false } = {}) => {
    const next = normalize(to);
    if (next === normalize(window.location.pathname)) { scrollTop(); return; }
    window.history[replace ? 'replaceState' : 'pushState']({}, '', next);
    setPath(next);
  }, []);

  const value = useMemo(() => ({ path, navigate }), [path, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

export function Link({ to, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handle = (e) => {
    onClick?.(e);
    // Let the browser handle new-tab clicks and modified clicks.
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || rest.target === '_blank') return;
    e.preventDefault();
    navigate(to);
  };
  return <a {...rest} href={to} onClick={handle}>{children}</a>;
}
