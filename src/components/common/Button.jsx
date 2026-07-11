import { Link } from "react-router-dom";
const styles = {
  primary: "bg-lime text-ink hover:bg-white",
  secondary: "border border-lime/70 text-lime hover:bg-lime hover:text-ink",
  ghost: "text-slate-300 hover:text-lime hover:bg-white/5",
};
export default function Button({
  children,
  variant = "primary",
  className = "",
  to,
  type = "button",
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${styles[variant]} ${className}`;
  return to ? (
    <Link to={to} className={classes} {...props}>
      {children}
    </Link>
  ) : (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
