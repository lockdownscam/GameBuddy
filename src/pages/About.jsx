import Card from "../components/common/Card";
const stats = [
  ["15K+", "Active players"],
  ["100+", "Games supported"],
  ["40+", "Countries represented"],
];
export default function About() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-20">
      <p className="text-sm font-bold text-lime">OUR MISSION</p>
      <h1 className="mt-3 max-w-3xl text-4xl font-black sm:text-6xl">
        Great multiplayer games deserve great teammates.
      </h1>
      <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">
        Game Buddy was built to make finding your people feel effortless. We help solo
        players turn quick sessions into meaningful, reliable squads.
      </p>
      <div className="mt-14 grid gap-4 md:grid-cols-3">
        {stats.map(([value, label]) => (
          <Card key={label}>
            <p className="text-4xl font-black text-lime">{value}</p>
            <p className="mt-2 text-slate-400">{label}</p>
          </Card>
        ))}
      </div>
      <Card className="mt-12 max-w-3xl">
        <h2 className="text-2xl font-bold">Our vision</h2>
        <p className="mt-3 leading-7 text-slate-400">
          A gaming world where nobody has to choose between playing alone and playing with
          the wrong people.
        </p>
      </Card>
    </main>
  );
}
