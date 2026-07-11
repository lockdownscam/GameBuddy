import { ArrowRight, Users, Zap } from "lucide-react";
import Button from "../common/Button";
import Card from "../common/Card";
export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(181,255,61,.14),transparent_27%),radial-gradient(circle_at_10%_80%,rgba(50,130,255,.13),transparent_28%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3 py-1.5 text-xs font-bold text-lime">
            <Zap size={14} /> YOUR SQUAD IS WAITING
          </p>
          <h1 className="max-w-3xl text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
            Never <span className="text-lime">solo queue</span> again.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-400">
            Find teammates who match your game, rank, playstyle, region and language. Less
            searching. More winning together.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button to="/register">
              Find your squad <ArrowRight size={17} />
            </Button>
            <Button variant="secondary" to="/games">
              Explore games
            </Button>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {["M", "J", "K", "S"].map((letter, i) => (
                <span
                  key={letter}
                  className={`grid h-8 w-8 place-items-center rounded-full border-2 border-ink text-xs font-bold ${i % 2 ? "bg-sky-500" : "bg-violet-500"}`}
                >
                  {letter}
                </span>
              ))}
            </div>
            Join 15,000+ players online now
          </div>
        </div>
        <div className="grid gap-4">
          <Card className="rotate-1 border-lime/30">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-slate-400">Looking for group</p>
                <h2 className="mt-1 text-2xl font-bold">Valorant · Ascendant</h2>
                <p className="mt-3 text-sm text-slate-400">EU · English · Competitive</p>
              </div>
              <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
                4 online
              </span>
            </div>
            <div className="mt-6 flex items-center gap-2 border-t border-line pt-4 text-sm">
              <Users size={18} className="text-lime" /> Needs one controller player
            </div>
          </Card>
          <div className="grid grid-cols-2 gap-4">
            <Card className="p-5">
              <p className="text-2xl font-black text-lime">15k+</p>
              <p className="mt-1 text-sm text-slate-400">Active gamers</p>
            </Card>
            <Card className="p-5">
              <p className="text-2xl font-black text-lime">100+</p>
              <p className="mt-1 text-sm text-slate-400">Supported games</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
