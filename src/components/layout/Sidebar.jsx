import { NavLink } from "react-router-dom";
import { sidebarLinks } from "../../data/sidebarLinks";
export default function Sidebar() {
  return (
    <aside className="rounded-2xl border border-line bg-panel p-3">
      <p className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-widest text-slate-500">
        Workspace
      </p>
      <nav className="flex gap-1 overflow-x-auto md:flex-col">
        {sidebarLinks.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${isActive ? "bg-lime text-ink" : "text-slate-400 hover:bg-white/5 hover:text-white"}`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
