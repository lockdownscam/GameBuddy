import Hero from "../components/home/Hero";
import Features from "../components/home/Features";
import GameCard from "../components/home/GameCard";
import Testimonials from "../components/home/Testimonials";
import FAQ from "../components/home/FAQ";
import Pricing from "../components/home/Pricing";
import { games } from "../data/games";
import Button from "../components/common/Button";
export default function Home() {
  return (
    <>
      <Hero />
      <Features />
      <section className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20" id="games">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-bold text-lime">POPULAR NOW</p>
            <h2 className="mt-2 text-3xl font-black">Pick your next party.</h2>
          </div>
          <Button variant="ghost" to="/games">
            View all games
          </Button>
        </div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {games.slice(0, 3).map((game) => (
            <GameCard key={game.name} game={game} />
          ))}
        </div>
      </section>
      <Testimonials />
      <FAQ />
      <Pricing />
    </>
  );
}
