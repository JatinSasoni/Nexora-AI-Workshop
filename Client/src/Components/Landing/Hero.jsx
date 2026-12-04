import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useClerk, useUser } from "@clerk/clerk-react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { FileText, Hash, Image as ImageIcon } from "lucide-react";
import { IMAGES, SAMPLE_ARTICLE, SAMPLE_TITLES } from "./data";
import { EASE } from "./motion";

/* One output card. Real results only, no app chrome. */
const Output = ({ Icon, label, className = "", delay, reduce, children }) => (
  <motion.figure
    initial={reduce ? false : { opacity: 0, y: 60, scale: 0.94 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ duration: 1.1, ease: EASE, delay }}
    className={`absolute ${className}`}
  >
    <motion.div
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.4, ease: EASE }}
      className="lp-raised rounded-2xl overflow-hidden shadow-[0_30px_80px_-30px_rgb(0_0_0/0.9)]"
    >
      <figcaption className="flex items-center gap-2 px-4 pt-3.5 pb-3 text-[13px] text-fg-2">
        <Icon className="w-3.5 h-3.5 text-brand-light" aria-hidden="true" />
        {label}
      </figcaption>
      {children}
    </motion.div>
  </motion.figure>
);

const Hero = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const reduce = useReducedMotion();
  const image = IMAGES[0];

  // Scroll-away: headline lines slide apart and the copy fades. The cards stay put.
  const ref = useRef(null);
  const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(raw, { stiffness: 120, damping: 30, mass: 0.4 });
  const line1 = useTransform(p, [0, 1], ["0%", "-18%"]);
  const line2 = useTransform(p, [0, 1], ["0%", "14%"]);
  const line3 = useTransform(p, [0, 1], ["0%", "-10%"]);
  const copyFade = useTransform(p, [0, 0.6], [1, 0]);

  const m = (v) => (reduce ? undefined : v);
  const start = () => (user ? navigate("/ai") : openSignIn({ forceRedirectUrl: "/ai" }));

  return (
    <section
      id="top"
      ref={ref}
      className="relative pt-14 sm:pt-20 lg:py-6 lg:h-[calc(100svh-4rem)] lg:min-h-[600px] lg:flex lg:items-center"
      aria-labelledby="hero-title"
    >
      {/* The one light on the page, behind the outputs. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 w-[70%] h-[760px] -z-10 rounded-[50%] bg-[radial-gradient(closest-side,rgb(61_90_254/0.32),transparent)] blur-3xl"
      />

      <div className="w-full mx-auto max-w-[1840px] px-5 sm:px-10 xl:px-[4vw] grid gap-14 lg:gap-0 lg:grid-cols-2 lg:items-center">
        {/* Copy */}
        <div className="relative z-40">
          <h1
            id="hero-title"
            className="lp-rise lp-rise-1 font-display font-semibold text-fg tracking-[-0.045em] leading-[0.92] text-[clamp(3.25rem,min(8vw,14svh),10rem)]"
          >
            <motion.span style={m({ x: line1 })} className="block">Write it,</motion.span>
            <motion.span style={m({ x: line2 })} className="block">title it,</motion.span>
            <motion.span style={m({ x: line3 })} className="block">picture it.</motion.span>
          </h1>
          <motion.div style={m({ opacity: copyFade })}>
            <p className="lp-rise lp-rise-2 mt-[clamp(1.25rem,3svh,2rem)] text-lg sm:text-xl leading-relaxed text-fg-2 max-w-[42ch]">
              Six AI tools in one workspace: an article writer, a blog title
              generator, image generation, background and object removal, and a
              resume reviewer.
            </p>
            <div className="lp-rise lp-rise-2 mt-[clamp(1.25rem,3.5svh,2.25rem)] flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={start}
                className="inline-flex items-center bg-fg text-night font-medium px-6 min-h-12 rounded-xl hover:bg-white active:scale-[0.97] transition cursor-pointer shadow-[0_0_0_1px_rgb(255_255_255/0.1),0_8px_30px_-8px_rgb(142_160_255/0.5)]"
              >
                {user ? "Open your dashboard" : "Start free"}
              </button>
              <a
                href="#pricing"
                className="lp-raised inline-flex items-center text-fg font-medium px-6 min-h-12 rounded-xl hover:bg-night-3 transition-colors"
              >
                See pricing
              </a>
            </div>
            <p className="lp-rise lp-rise-2 mt-4 text-sm text-fg-3">10 free generations. No card needed.</p>
          </motion.div>
        </div>

        {/* Outputs: the headline's three verbs, as real Nexora results.
            The group is sized from the screen height so the cards stay close and overlap. */}
        <div
          className="relative w-full h-[520px] sm:h-[620px] lg:h-[min(calc(100svh-7rem),760px)] lg:max-w-[min(100%,96svh)] lg:justify-self-end"
          aria-label="Examples of what Nexora makes"
        >
          {/* picture it */}
          <Output
            Icon={ImageIcon}
            label="Generated image"
            delay={0.35}
            reduce={reduce}
            className="right-0 top-0 w-[64%] sm:w-[58%] z-10"
          >
            <img
              src={image.src}
              alt={`${image.prompt}, ${image.style} style`}
              width="600"
              height="600"
              className="w-full aspect-square object-cover"
            />
          </Output>

          {/* write it */}
          <Output
            Icon={FileText}
            label="Article"
            delay={0.5}
            reduce={reduce}
            className="left-0 top-[22%] w-[66%] sm:w-[58%] z-20"
          >
            <div className="px-4 pb-5">
              <p className="font-display text-[17px] sm:text-lg font-semibold text-fg leading-snug tracking-[-0.01em]">
                {SAMPLE_ARTICLE.title}
              </p>
              <p className="mt-2.5 text-[13px] leading-relaxed text-fg-2 line-clamp-3">
                {SAMPLE_ARTICLE.paragraphs[0]}
              </p>
            </div>
          </Output>

          {/* title it */}
          <Output
            Icon={Hash}
            label="Blog titles"
            delay={0.65}
            reduce={reduce}
            className="left-[14%] bottom-0 w-[70%] sm:w-[62%] z-30"
          >
            <ol className="px-4 pb-4 space-y-2">
              {SAMPLE_TITLES.map((t, i) => (
                <li
                  key={t}
                  className={`text-[13px] rounded-lg px-3 py-2.5 ${
                    i === 0 ? "bg-fg text-night font-medium" : "bg-white/[0.04] text-fg-2"
                  }`}
                >
                  {t}
                </li>
              ))}
            </ol>
          </Output>
        </div>
      </div>
    </section>
  );
};

export default Hero;
