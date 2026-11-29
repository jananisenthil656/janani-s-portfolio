import { useCallback, useEffect, useRef, useState } from 'react';
import CertificationCard from './CertificationCard.jsx';
import Icon from './Icon.jsx';

export default function CertificationCarousel({ items }) {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('.cert-card');
    const step = (card ? card.offsetWidth : 300) + 24;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); scrollByCard(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); scrollByCard(-1); }
  };

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label="Certifications">
      <button className="carousel-btn prev" onClick={() => scrollByCard(-1)} disabled={edge.start} aria-label="Previous certificates"><Icon name="prev" /></button>
      <div className="carousel-track" ref={trackRef} onScroll={update} onKeyDown={onKey} tabIndex={0}>
        {items.map((c, i) => (
          <CertificationCard key={c.id} index={i} title={c.title} issuer={c.issuer} date={c.date} image={c.image} link={c.link} />
        ))}
      </div>
      <button className="carousel-btn next" onClick={() => scrollByCard(1)} disabled={edge.end} aria-label="Next certificates"><Icon name="next" /></button>
    </div>
  );
}
