import GameCard from "../components/home/GameCard";
import { games } from "../data/games";
export default function Games() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16">
      <p className="text-sm font-bold text-lime">GAME DIRECTORY</p>
      <h1 className="mt-2 text-4xl font-black">Find your game. Find your people.</h1>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {games.map((game) => (
          <GameCard key={game.name} game={game} />
        ))}
      </div>
    </main>
  );
}
