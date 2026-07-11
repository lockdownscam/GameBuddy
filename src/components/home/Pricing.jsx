import Card from "../common/Card";
import Button from "../common/Button";
import { pricing } from "../../data/pricing";
export default function Pricing() {
  return (
    <section className="mx-auto max-w-7xl scroll-mt-24 px-5 py-20" id="pricing">
      <p className="text-center text-sm font-bold text-lime">MEMBERSHIP</p>
      <h2 className="mt-3 text-center text-3xl font-black">Choose your way to play.</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {pricing.map((plan) => (
          <Card key={plan.name} className={plan.popular ? "border-lime bg-lime/5" : ""}>
            {plan.popular && (
              <span className="rounded-full bg-lime px-2 py-1 text-xs font-bold text-ink">
                MOST POPULAR
              </span>
            )}
            <h3 className="mt-4 text-xl font-bold">{plan.name}</h3>
            <p className="mt-2 text-sm text-slate-400">{plan.description}</p>
            <p className="mt-5 text-4xl font-black">
              {plan.price}
              <span className="text-sm font-normal text-slate-500">/mo</span>
            </p>
            <ul className="my-6 space-y-3 text-sm text-slate-300">
              {plan.features.map((f) => (
                <li key={f}>✓ {f}</li>
              ))}
            </ul>
            <Button
              to="/register"
              variant={plan.popular ? "primary" : "secondary"}
              className="w-full"
            >
              Get started
            </Button>
          </Card>
        ))}
      </div>
    </section>
  );
}
