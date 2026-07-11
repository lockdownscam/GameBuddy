import Card from "../common/Card";
import { features } from "../../data/features";
export default function Features() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <div className="max-w-xl">
        <p className="text-sm font-bold text-lime">MADE FOR TEAM PLAY</p>
        <h2 className="mt-3 text-3xl font-black sm:text-4xl">
          Find people who actually fit your game.
        </h2>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <Card key={title}>
            <Icon className="text-lime" />
            <h3 className="mt-5 font-bold">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">{text}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
