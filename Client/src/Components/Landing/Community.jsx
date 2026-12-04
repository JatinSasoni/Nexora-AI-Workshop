import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Heart } from "lucide-react";
import { IMAGES } from "./data";
import { Reveal } from "./motion";

/** Real published images, inside the page margins, moving at different speeds as you pass. */
const Community = () => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // The large image rises while the stacked pair drifts down: a gentle scissor as you pass.
  const lead = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const side = useTransform(scrollYProgress, [0, 1], [-30, 50]);

  return (
    <section id="community" aria-labelledby="community-title" className="mt-32 sm:mt-44 bg-night-2 border-y border-hair scroll-mt-16 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 pt-24 sm:pt-32 pb-12 sm:pb-16">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <Reveal as="h2" from="left" id="community-title" className="lg:col-span-6 font-display text-4xl sm:text-6xl font-semibold text-fg tracking-[-0.04em] leading-[1]">
            Made in Nexora, shared in Community
          </Reveal>
          <Reveal as="p" from="right" delay={0.1} className="lg:col-span-5 lg:col-start-8 text-fg-2 leading-relaxed max-w-[46ch]">
            Images start private. Turn on “Make this image public” when you
            generate one and it joins the Community feed, where members can
            like it.
          </Reveal>
        </div>
      </div>

      {/* Inside the page margins: one large image, two stacked beside it. */}
      <div
        ref={ref}
        className="mx-auto max-w-[980px] px-5 sm:px-10 pt-4 pb-24 sm:pb-32 grid gap-5 md:grid-cols-12"
      >
        <motion.figure style={reduce ? undefined : { y: lead }} className="group md:col-span-7">
          <div className="overflow-hidden rounded-2xl ring-1 ring-hair">
            <img
              src={IMAGES[0].src}
              alt={`${IMAGES[0].prompt}, ${IMAGES[0].style} style`}
              width="600"
              height="600"
              loading="lazy"
              className="w-full aspect-square object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
            />
          </div>
          <Caption img={IMAGES[0]} />
        </motion.figure>

        <motion.div style={reduce ? undefined : { y: side }} className="md:col-span-5 grid gap-5 content-start">
          {IMAGES.slice(1).map((img) => (
            <figure key={img.id} className="group">
              <div className="overflow-hidden rounded-2xl ring-1 ring-hair">
                <img
                  src={img.src}
                  alt={`${img.prompt}, ${img.style} style`}
                  width="600"
                  height="600"
                  loading="lazy"
                  className="w-full aspect-[4/3] object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />
              </div>
              <Caption img={img} />
            </figure>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Caption = ({ img }) => (
  <figcaption className="mt-4 flex items-start justify-between gap-4 text-sm">
    <span className="text-fg">
      “{img.prompt}”
      <span className="text-fg-3">, {img.style}</span>
    </span>
    <span className="shrink-0 inline-flex items-center gap-1.5 text-fg-2" aria-label={`${img.likes} likes`}>
      <Heart className="w-4 h-4" aria-hidden="true" /> {img.likes}
    </span>
  </figcaption>
);

export default Community;
