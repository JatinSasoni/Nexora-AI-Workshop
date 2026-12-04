import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { SquarePen, Sparkles, UserPlus } from "lucide-react";
import { Reveal } from "./motion";

// A real sequence, so the steps are an ordered list.
const STEPS = [
  {
    title: "Create an account",
    body: "Sign up with Clerk in under a minute. You start on the free plan with 10 generations.",
    Icon: UserPlus,
  },
  {
    title: "Pick a tool and describe what you want",
    body: "A topic and a length for an article, a keyword for titles, a sentence for an image, or a file to clean up or review.",
    Icon: SquarePen,
  },
  {
    title: "Copy, download or publish",
    body: "Copy text straight out, download images, and find everything again in your dashboard. Publish the images you are proud of.",
    Icon: Sparkles,
  },
];

const cardClass = "lp-raised rounded-2xl p-7 sm:p-9 flex flex-col min-h-[300px]";

const StepBody = ({ step, i }) => (
  <>
    <div className="flex items-center justify-between">
      <span className="font-display text-7xl font-semibold text-brand-light/90 leading-none tracking-[-0.05em]" aria-hidden="true">
        {i + 1}
      </span>
      <span className="grid place-items-center w-11 h-11 rounded-xl bg-white/[0.05]">
        <step.Icon className="w-5 h-5 text-fg-2" aria-hidden="true" />
      </span>
    </div>
    <h3 className="mt-auto pt-10 text-xl font-semibold text-fg">{step.title}</h3>
    <p className="mt-3 text-fg-2 leading-relaxed max-w-[36ch]">{step.body}</p>
  </>
);

/** Each step slides in from the right over its own slice of the scroll, then stays. */
const useStepMotion = (progress, i) => {
  const start = i * 0.27;
  const end = start + 0.25;
  return {
    x: useTransform(progress, [start, end], ["60vw", "0vw"]),
    opacity: useTransform(progress, [start, start + 0.12], [0, 1]),
    rotate: useTransform(progress, [start, end], [6, 0]),
  };
};

const Heading = () => (
  <h2 id="how-title" className="font-display text-4xl sm:text-6xl font-semibold text-fg tracking-[-0.04em] leading-[1] max-w-[16ch]">
    From sign-up to first draft in three steps
  </h2>
);

const HowItWorks = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const motions = [useStepMotion(p, 0), useStepMotion(p, 1), useStepMotion(p, 2)];
  const barScale = useTransform(p, [0, 0.8], [0, 1]);

  return (
    <section aria-labelledby="how-title" className="mt-32 sm:mt-44">
      {/* Phones and reduced motion: a plain list that slides in once. */}
      <div className={`mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 ${reduce ? "" : "lg:sr-only"}`}>
        <Reveal>
          <Heading />
        </Reveal>
        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.1} className={cardClass}>
              <StepBody step={s} i={i} />
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Desktop: pinned scene. The section holds still while the steps arrive. */}
      {!reduce && (
        <div ref={ref} className="hidden lg:block relative h-[280vh]" aria-hidden="true">
          <div className="sticky top-0 h-svh flex flex-col justify-center overflow-hidden">
            <div className="mx-auto w-full max-w-[1600px] px-16">
              <div className="flex items-end justify-between gap-10">
                <p className="font-display text-6xl font-semibold text-fg tracking-[-0.04em] leading-[1] max-w-[16ch]">
                  From sign-up to first draft in three steps
                </p>
                <div className="w-64 h-1 rounded-full bg-white/[0.08] overflow-hidden mb-3">
                  <motion.div style={{ scaleX: barScale }} className="h-full origin-left bg-brand-light" />
                </div>
              </div>
              <div className="mt-14 grid grid-cols-3 gap-5">
                {STEPS.map((s, i) => (
                  <motion.div key={s.title} style={motions[i]} className={cardClass}>
                    <StepBody step={s} i={i} />
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HowItWorks;
