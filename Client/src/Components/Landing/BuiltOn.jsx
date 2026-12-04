import { Reveal } from "./motion";

// Honest credibility: the services Nexora actually runs on (no invented customers).
const SERVICES = [
  { name: "Google Gemini", role: "Writing and reviews" },
  { name: "Clipdrop", role: "Image generation" },
  { name: "Cloudinary", role: "Background and object removal" },
  { name: "Clerk", role: "Sign-in and billing" },
  { name: "MongoDB", role: "Your saved work" },
];

const BuiltOn = () => (
  <section aria-labelledby="built-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-24 sm:mt-32">
    <h2 id="built-title" className="text-sm text-fg-3 text-center">
      Built on services you already know
    </h2>
    <ul className="mt-8 grid grid-cols-2 sm:grid-cols-5 gap-px rounded-2xl overflow-hidden bg-hair">
      {SERVICES.map((s, i) => (
        <Reveal
          as="li"
          key={s.name}
          delay={i * 0.06}
          className="bg-night px-4 py-6 text-center last:col-span-2 sm:last:col-span-1"
        >
          <span className="block font-display text-lg sm:text-xl font-semibold text-fg tracking-[-0.01em]">{s.name}</span>
          <span className="mt-1 block text-[13px] text-fg-3">{s.role}</span>
        </Reveal>
      ))}
    </ul>
  </section>
);

export default BuiltOn;
