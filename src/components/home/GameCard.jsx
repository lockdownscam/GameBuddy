import { Users, ArrowUpRight } from "lucide-react";
import Card from "../common/Card";
import Button from "../common/Button";
export default function GameCard({ game }) {
  return (
    <Card className="group overflow-hidden p-0">
      <div className="relative h-36 overflow-hidden">
        <img
          alt={`${game.name} artwork`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          src={game.image}
        />
        <span className="absolute left-5 top-5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-bold backdrop-blur-sm">
          {game.tag}
        </span>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold">{game.name}</h3>
        <p className="mt-1 text-sm text-slate-400">{game.genre}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="flex items-center gap-1 text-sm text-lime">
            <Users size={15} />
            {game.players} online
          </span>
          <Button to="/register" variant="ghost" className="p-1 text-lime">
            <ArrowUpRight size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
}
