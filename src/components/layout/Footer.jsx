import { Gamepad2, MessageCircle, Radio, Send } from "lucide-react";
import { Link } from "react-router-dom";
import Button from "../common/Button";
import Input from "../common/Input";
import { footerLinks, socialLinks } from "../../data/footerLinks";

const socialIcons = {
  MessageCircle,
  Send,
  Radio,
};

export default function Footer() {
  const handleNewsletterSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <footer className="mt-auto overflow-hidden border-t border-line bg-[#07090d]">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:py-16">
        {/* Newsletter call to action */}
        <section className="relative overflow-hidden rounded-3xl border border-lime/25 bg-panel px-6 py-8 sm:px-9 sm:py-10">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-lime/10 blur-3xl" />

          <div className="relative grid items-center gap-7 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold tracking-[0.2em] text-lime">
                SQUAD UP WEEKLY
              </p>
              <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                Fresh games. Better teammates. No spam.
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-400">
                Get a weekly drop of active communities, game nights, and tips for finding
                your perfect squad.
              </p>
            </div>

            <form
              className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
              onSubmit={handleNewsletterSubmit}
            >
              <Input
                aria-label="Email address for newsletter"
                className="flex-1"
                id="newsletter-email"
                placeholder="you@example.com"
                type="email"
                required
              />
              <Button className="shrink-0" type="submit">
                Join the squad
              </Button>
            </form>
          </div>
        </section>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand summary */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link className="flex items-center gap-2 text-xl font-black" to="/">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-lime text-ink">
                <Gamepad2 size={22} />
              </span>
              Game Buddy
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
              The easiest way to turn solo queue into a squad you can count on.
            </p>

            <div className="mt-5 flex items-center gap-2">
              {socialLinks.map(({ label, icon }) => {
                const Icon = socialIcons[icon];

                return (
                  <button
                    key={label}
                    aria-label={label}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-line text-slate-400 transition hover:border-lime/50 hover:bg-lime/10 hover:text-lime"
                    type="button"
                  >
                    <Icon size={17} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Navigation groups */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-bold text-white">{title}</h3>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      className="text-sm text-slate-400 transition hover:text-lime"
                      to={link.to}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h3 className="text-sm font-bold text-white">Ready to play?</h3>
            <p className="mt-4 text-sm leading-6 text-slate-400">
              Build a profile and meet teammates who match your style.
            </p>
            <Button className="mt-5" to="/register">
              Create free profile
            </Button>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-line pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Game Buddy. Built for better squads.</p>
          <div className="flex gap-5">
            <Link className="transition hover:text-lime" to="/contact">
              Privacy
            </Link>
            <Link className="transition hover:text-lime" to="/contact">
              Terms
            </Link>
            <Link className="transition hover:text-lime" to="/contact">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
