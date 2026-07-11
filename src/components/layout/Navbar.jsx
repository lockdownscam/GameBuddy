import { useState } from "react";
import { Menu, X, Gamepad2 } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import { navLinks } from "../../data/navLinks";
import useAuth from "../../hooks/useAuth";
import Button from "../common/Button";
export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const item = ({ isActive }) =>
    `text-sm font-medium transition ${isActive ? "text-lime" : "text-slate-300 hover:text-lime"}`;
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-black tracking-tight">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-lime text-ink">
            <Gamepad2 size={21} />
          </span>
          Game Buddy
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} className={item}>
              {l.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          {user ? (
            <>
              <span className="text-sm text-slate-400">Hey, {user.name}</span>
              <Button variant="ghost" onClick={logout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" to="/login">
                Log in
              </Button>
              <Button to="/register">Join free</Button>
            </>
          )}
        </div>
        <button
          className="md:hidden text-lime"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-line bg-ink px-5 pb-5 md:hidden">
          <nav className="flex flex-col gap-1 py-3">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                onClick={() => setOpen(false)}
                to={l.to}
                className={item}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>
          <Button
            className="w-full"
            to={user ? "/dashboard" : "/register"}
            onClick={() => setOpen(false)}
          >
            {user ? "Go to dashboard" : "Join free"}
          </Button>
        </div>
      )}
    </header>
  );
}
