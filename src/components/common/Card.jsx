export default function Card({ children, className = "" }) {
  return (
    <article
      className={`rounded-2xl border border-line bg-panel/80 p-6 shadow-xl shadow-black/10 transition duration-200 hover:border-lime/35 ${className}`}
    >
      {children}
    </article>
  );
}
