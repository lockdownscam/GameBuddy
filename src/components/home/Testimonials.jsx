import Card from "../common/Card";
import { testimonials } from "../../data/testimonials";
export default function Testimonials() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20">
      <p className="text-center text-sm font-bold text-lime">PLAYER STORIES</p>
      <h2 className="mt-3 text-center text-3xl font-black">
        Better games start with better company.
      </h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {testimonials.map((t) => (
          <Card key={t.name}>
            <p className="text-lg leading-7">“{t.quote}”</p>
            <div className="mt-6 border-t border-line pt-4">
              <p className="font-bold">{t.name}</p>
              <p className="text-sm text-lime">{t.game}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
