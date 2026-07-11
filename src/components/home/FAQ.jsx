import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faq } from "../../data/faq";
export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-center text-sm font-bold text-lime">FAQ</p>
      <h2 className="mt-3 text-center text-3xl font-black">Questions, answered.</h2>
      <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-panel">
        {faq.map((item, i) => (
          <button
            key={item.q}
            onClick={() => setOpen(open === i ? -1 : i)}
            className="w-full px-5 py-5 text-left"
          >
            <span className="flex items-center justify-between font-bold">
              {item.q}
              <ChevronDown
                className={`text-lime transition ${open === i ? "rotate-180" : ""}`}
              />
            </span>
            {open === i && (
              <p className="pt-3 pr-8 text-sm leading-6 text-slate-400">{item.a}</p>
            )}
          </button>
        ))}
      </div>
    </section>
  );
}
