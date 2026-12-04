import { Reveal } from "./motion";
import { FileText, Hash } from "lucide-react";
import { dummyCreationData } from "../../assets/assets";
import { SAMPLE_ARTICLE } from "./data";

const formatDate = (iso) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

const TYPE_LABEL = { article: "Article", "blog-title": "Blog titles", image: "Image" };

const H3 = ({ children }) => (
  <Reveal as="h3" from="left" className="font-display text-3xl sm:text-[44px] font-semibold text-fg tracking-[-0.035em] leading-[1.02]">
    {children}
  </Reveal>
);

/* A dark bezel around a light product surface: the product is the brightest thing on the page. */
const Bezel = ({ children, className = "" }) => (
  <div className={`rounded-[22px] p-1.5 bg-white/[0.04] shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_0_0_1px_var(--color-hair),0_40px_100px_-40px_rgb(0_0_0/0.9)] ${className}`}>
    {children}
  </div>
);

/* Writing: the real output set as a document. */
const Writing = () => (
  <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
    <div className="min-w-0 lg:col-span-5">
      <H3>Articles that arrive with their headings</H3>
      <p className="mt-6 text-fg-2 leading-relaxed max-w-[44ch]">
        Give a topic and a length. Gemini returns a structured draft with a
        title, sections and lists, rendered the way you would publish it and
        ready to copy into your editor.
      </p>
      <dl className="mt-10 grid grid-cols-3 max-w-md rounded-xl overflow-hidden gap-px bg-hair">
        {[
          ["Short", "500–800 words"],
          ["Medium", "800–1,200"],
          ["Long", "1,200+"],
        ].map(([k, v]) => (
          <div key={k} className="bg-night px-4 py-3">
            <dt className="text-sm font-medium text-fg">{k}</dt>
            <dd className="text-[13px] text-fg-3">{v}</dd>
          </div>
        ))}
      </dl>
    </div>

    <Reveal as="figure" from="right" className="min-w-0 lg:col-span-7">
      <Bezel>
        <div className="bg-night-2 rounded-2xl px-6 sm:px-10 py-8 sm:py-10">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[15px] font-semibold text-fg">Generated article</p>
            <span className="text-[13px] text-fg-3">Topic: {SAMPLE_ARTICLE.topic}</span>
          </div>
          <h4 className="mt-6 font-display text-2xl sm:text-[28px] font-semibold text-fg leading-tight tracking-[-0.02em]">
            {SAMPLE_ARTICLE.title}
          </h4>
          {SAMPLE_ARTICLE.paragraphs.map((p) => (
            <p key={p.slice(0, 16)} className="mt-4 text-[15px] text-fg-2 leading-relaxed max-w-[62ch]">{p}</p>
          ))}
          <h5 className="mt-6 font-display font-semibold text-fg">{SAMPLE_ARTICLE.subhead}</h5>
          <ul className="mt-2 list-disc pl-5 text-[15px] text-fg-2 space-y-1.5 marker:text-fg-3">
            {SAMPLE_ARTICLE.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
        </div>
      </Bezel>
      <figcaption className="mt-4 text-sm text-fg-3">An unedited article from Nexora, shortened.</figcaption>
    </Reveal>
  </div>
);

/* Dashboard: the real dashboard screen with the project's own saved creations. */
const Dashboard = () => (
  <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
    <Reveal as="figure" from="left" className="min-w-0 lg:col-span-7 order-2 lg:order-1">
      <Bezel>
        <div className="rounded-2xl bg-night p-5 sm:p-7">
          <p className="font-display text-2xl font-semibold text-fg tracking-[-0.03em]">Good evening, Jatin</p>
          <dl className="mt-5 grid grid-cols-2 gap-px rounded-xl overflow-hidden bg-hair">
            <div className="bg-night-2 px-4 py-4">
              <dt className="text-[13px] text-fg-3">Total creations</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-fg">{dummyCreationData.length}</dd>
            </div>
            <div className="bg-night-2 px-4 py-4">
              <dt className="text-[13px] text-fg-3">Plan</dt>
              <dd className="mt-1 font-display text-2xl font-semibold text-fg">Free</dd>
            </div>
          </dl>
          <p className="mt-6 mb-3 text-sm font-medium text-fg">Recent creations</p>
          <ul className="space-y-2.5">
            {dummyCreationData.map((c) => {
              const Icon = c.type === "article" ? FileText : Hash;
              return (
                <li key={c.id} className="lp-raised rounded-xl px-4 py-3 flex items-center gap-4">
                  <span className="grid place-items-center w-8 h-8 rounded-lg bg-white/[0.05] shrink-0">
                    <Icon className="w-4 h-4 text-fg-2" aria-hidden="true" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm text-fg truncate">{c.prompt}</p>
                    <p className="text-[13px] text-fg-3">{formatDate(c.created_at)}</p>
                  </div>
                  <span className="hidden sm:inline shrink-0 text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.06] text-fg-2">
                    {TYPE_LABEL[c.type]}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </Bezel>
      <figcaption className="mt-4 text-sm text-fg-3">The dashboard, with three saved creations.</figcaption>
    </Reveal>

    <div className="min-w-0 lg:col-span-4 lg:col-start-9 order-1 lg:order-2">
      <H3>Nothing you make gets lost</H3>
      <p className="mt-6 text-fg-2 leading-relaxed max-w-[42ch]">
        Every article, title list and image is saved to your dashboard with the
        prompt that produced it. Open one to read it in full, or copy it out
        weeks later.
      </p>
    </div>
  </div>
);

/* The image and utility tools, as a plain list rather than a card grid. */
const OTHER_TOOLS = [
  ["Generate image", "Describe a scene and choose one of seven styles, from Realistic to Ghibli.", "Premium"],
  ["Remove background", "Upload a photo and get the subject back on a transparent background.", "Premium"],
  ["Remove object", "Name one object in a photo, such as a watch or a spoon, and it is removed and filled in.", "Premium"],
  ["Review resume", "Upload a PDF and get notes on its strengths, its weaknesses and what to change.", "Premium"],
  ["Blog titles", "Pick a keyword and one of eight categories to get a list of title options.", "Free"],
];

const ToolList = () => (
  <div className="grid gap-10 lg:grid-cols-12">
    <div className="lg:col-span-4">
      <H3>And the rest of the sidebar</H3>
    </div>
    <ul className="lg:col-span-8">
      {OTHER_TOOLS.map(([name, desc, plan], i) => (
        <Reveal
          as="li"
          from="right"
          delay={i * 0.07}
          amount={0.6}
          key={name}
          className="grid sm:grid-cols-[200px_1fr_auto] gap-x-6 gap-y-2 py-6 border-t border-hair first:border-t-0 sm:first:border-t"
        >
          <span className="font-medium text-fg">{name}</span>
          <span className="text-fg-2">{desc}</span>
          <span
            className={`justify-self-start text-xs font-medium px-2.5 py-1 rounded-md h-fit ${
              plan === "Free" ? "bg-brand/15 text-brand-light" : "bg-white/[0.06] text-fg-2"
            }`}
          >
            {plan}
          </span>
        </Reveal>
      ))}
    </ul>
  </div>
);

const Features = () => (
  <section id="features" aria-labelledby="features-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-28 sm:mt-40 scroll-mt-20">
    <h2 id="features-title" className="sr-only">Features</h2>
    <div className="space-y-32 sm:space-y-44">
      <Writing />
      <Dashboard />
      <ToolList />
    </div>
  </section>
);

export default Features;
