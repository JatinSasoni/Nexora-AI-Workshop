import { useState } from "react";
import { Reveal } from "./motion";
import { useNavigate } from "react-router-dom";

/** Closes the page with the first real action: type a topic, open the writer with it. */
const FinalCta = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const t = topic.trim();
    navigate(t ? `/ai/write-article?${new URLSearchParams({ topic: t })}` : "/ai/write-article");
  };

  return (
    <section aria-labelledby="cta-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-32 sm:mt-44">
      <Reveal from="scale" amount={0.4} className="lp-raised relative overflow-hidden rounded-[28px] px-6 sm:px-12 lg:px-16 py-16 sm:py-24 text-center">
        {/* Light from below, echoing the hero. */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 -bottom-1/2 -translate-x-1/2 w-[120%] h-full rounded-[50%] bg-[radial-gradient(closest-side,rgb(61_90_254/0.4),transparent)] blur-2xl"
        />
        <div className="relative">
          <h2 id="cta-title" className="font-display text-[clamp(2.5rem,6vw,4.75rem)] font-semibold text-fg tracking-[-0.045em] leading-[0.98] max-w-[14ch] mx-auto">
            What will you write first?
          </h2>
          <p className="mt-6 text-fg-2 leading-relaxed max-w-[44ch] mx-auto">
            Type a topic. The article writer opens with it filled in, after a
            quick sign-up if you are new.
          </p>
          <form onSubmit={submit} className="mt-10 mx-auto max-w-xl flex flex-col sm:flex-row gap-3 p-1.5 rounded-2xl bg-night/70 shadow-[0_0_0_1px_var(--color-hair-2)]">
            <label htmlFor="cta-topic" className="sr-only">Article topic</label>
            <input
              id="cta-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              maxLength={200}
              placeholder="How to start a study group"
              className="flex-1 min-h-12 rounded-xl bg-transparent text-fg px-4 placeholder:text-fg-3 outline-none"
            />
            <button
              type="submit"
              className="min-h-12 px-6 rounded-xl bg-fg text-night font-medium hover:bg-white active:scale-[0.97] transition cursor-pointer"
            >
              Write the article
            </button>
          </form>
        </div>
      </Reveal>
    </section>
  );
};

export default FinalCta;
