import { Reveal } from "./motion";
import { Plus } from "lucide-react";
import { FAQ } from "./data";

const Faq = () => (
  <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-32 sm:mt-44 scroll-mt-20">
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Stays in view (below the nav) while the questions scroll past. */}
      <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
        <Reveal as="h2" from="left" id="faq-title" className="font-display text-4xl sm:text-5xl font-semibold text-fg tracking-[-0.035em] leading-[1.02]">
          Questions
        </Reveal>
        <p className="mt-6 text-fg-2 leading-relaxed">
          Something else?{" "}
          <a href="mailto:jatin8872648396@gmail.com" className="text-fg font-medium underline underline-offset-4 decoration-hair-2 hover:decoration-fg transition-colors">
            Email us
          </a>
          .
        </p>
      </div>
      <div className="lg:col-span-8">
        {FAQ.map(({ q, a }) => (
          <details key={q} className="group border-t border-hair last:border-b">
            <summary className="flex items-center justify-between gap-6 py-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden text-fg font-medium text-[17px] hover:text-white">
              {q}
              <span className="grid place-items-center w-8 h-8 rounded-full bg-white/[0.06] shrink-0 transition-colors group-open:bg-white/[0.12]">
                <Plus className="w-4 h-4 text-fg-2 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-open:rotate-45" aria-hidden="true" />
              </span>
            </summary>
            <p className="pb-7 -mt-1 text-fg-2 leading-relaxed max-w-[62ch]">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
