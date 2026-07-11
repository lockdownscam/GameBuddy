export default function Input({ label, id, className = "", ...props }) {
  return (
    <label
      className={`block text-sm font-medium text-slate-200 ${className}`}
      htmlFor={id}
    >
      {label && <span className="mb-2 block">{label}</span>}
      <input
        id={id}
        className="w-full rounded-xl border border-line bg-ink px-4 py-3 text-white outline-none placeholder:text-slate-600 focus:border-lime"
        {...props}
      />
    </label>
  );
}
