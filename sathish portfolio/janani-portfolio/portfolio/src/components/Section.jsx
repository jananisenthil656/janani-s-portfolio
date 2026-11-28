import useReveal from '../hooks/useReveal.js';

export default function Section({ id, className = '', children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className={`section reveal ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
}
