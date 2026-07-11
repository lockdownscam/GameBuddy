import Sidebar from "../components/layout/Sidebar";
import Card from "../components/common/Card";
import Table from "../components/common/Table";
import Button from "../components/common/Button";
import useAuth from "../hooks/useAuth";
const rows = [
  { name: "NicoPlayz", game: "Valorant", rank: "Ascendant 2", region: "EU" },
  { name: "Rin", game: "Apex Legends", rank: "Diamond 4", region: "NA" },
  { name: "Kira", game: "League of Legends", rank: "Emerald 1", region: "EU" },
];
const columns = [
  {
    key: "name",
    label: "Player",
    render: (r) => <span className="font-bold text-white">{r.name}</span>,
  },
  { key: "game", label: "Game" },
  { key: "rank", label: "Rank" },
  { key: "region", label: "Region" },
];
export default function Dashboard() {
  const { user } = useAuth();
  return (
    <main className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[220px_1fr]">
      <Sidebar />
      <div>
        <p className="text-sm text-lime">GOOD EVENING</p>
        <h1 className="mt-1 text-3xl font-black">
          Welcome back, {user?.name || "Player"}.
        </h1>
        <div className="mt-7 grid gap-4 sm:grid-cols-3">
          {[
            ["12", "Profile views"],
            ["4", "New matches"],
            ["86%", "Squad compatibility"],
          ].map(([n, l]) => (
            <Card key={l} className="p-5">
              <p className="text-3xl font-black text-lime">{n}</p>
              <p className="mt-1 text-sm text-slate-400">{l}</p>
            </Card>
          ))}
        </div>
        <Card className="mt-6">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="font-bold">Teammates for you</h2>
              <p className="text-sm text-slate-400">Matched around your preferences</p>
            </div>
            <Button variant="secondary" to="/games">
              Discover
            </Button>
          </div>
          <Table columns={columns} rows={rows} />
        </Card>
      </div>
    </main>
  );
}
