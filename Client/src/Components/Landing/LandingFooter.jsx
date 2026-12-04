import { Link } from "react-router-dom";

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Write article", to: "/ai/write-article" },
      { label: "Blog titles", to: "/ai/blog-titles" },
      { label: "Generate image", to: "/ai/generate-images" },
      { label: "Remove background", to: "/ai/remove-background" },
      { label: "Remove object", to: "/ai/remove-object" },
      { label: "Review resume", to: "/ai/review-resume" },
    ],
  },
  {
    title: "Nexora",
    links: [
      { label: "Community", href: "#community" },
      { label: "Pricing", href: "#pricing" },
      { label: "FAQ", href: "#faq" },
      { label: "Dashboard", to: "/ai" },
    ],
  },
  {
    title: "Contact",
    links: [{ label: "jatin8872648396@gmail.com", href: "mailto:jatin8872648396@gmail.com" }],
  },
];

const LandingFooter = () => (
  <footer className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-32 sm:mt-40 pb-10">
    <div className="grid gap-10 md:grid-cols-12 border-t border-hair pt-14">
      <div className="md:col-span-4">
        <img src="/logo.png" alt="Nexora" width="1041" height="183" className="logo-white h-[20px] w-auto" />
        <p className="mt-5 text-sm text-fg-2 max-w-[32ch]">
          Six AI tools for writing and images, in one workspace.
        </p>
      </div>
      {COLUMNS.map((col) => (
        <nav key={col.title} aria-label={col.title} className="md:col-span-2 first-of-type:md:col-start-6 last:md:col-span-3">
          <h2 className="text-sm font-medium text-fg">{col.title}</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {col.links.map((l) => (
              <li key={l.label}>
                {l.to ? (
                  <Link to={l.to} className="text-fg-3 hover:text-fg transition-colors">{l.label}</Link>
                ) : (
                  <a href={l.href} className="text-fg-3 hover:text-fg transition-colors break-all">{l.label}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      ))}
    </div>

    {/* The name returns at full width as the page's closing image. */}
    <p
      aria-hidden="true"
      className="mt-20 font-display font-semibold tracking-[-0.06em] leading-[0.8] text-[clamp(5rem,22vw,20rem)] text-white/[0.04] select-none text-center"
    >
      Nexora
    </p>
    <p className="mt-8 text-sm text-fg-3">© {new Date().getFullYear()} Jatin Sasoni. All rights reserved.</p>
  </footer>
);

export default LandingFooter;
