import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserButton, useClerk, useUser } from "@clerk/clerk-react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { href: "#features", label: "Tools" },
  { href: "#community", label: "Community" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

const LandingNav = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const signIn = () => openSignIn({ forceRedirectUrl: "/ai" });

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow] duration-300 ${
        scrolled || open
          ? "bg-night/80 backdrop-blur-md shadow-[0_1px_0_var(--color-hair)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1840px] px-5 sm:px-10 xl:px-[4vw] h-16 flex items-center justify-between gap-6">
        <a href="#top" className="shrink-0" aria-label="Nexora home">
          <img src="/logo.png" alt="Nexora" width="1041" height="183" className="logo-white h-[20px] w-auto" />
        </a>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8 text-sm text-fg-2">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-fg transition-colors">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {user ? (
            <>
              <button
                type="button"
                onClick={() => navigate("/ai")}
                className="hidden sm:inline-flex items-center bg-fg text-night text-sm font-medium px-4 min-h-10 rounded-lg hover:bg-white active:scale-[0.97] transition cursor-pointer"
              >
                Open dashboard
              </button>
              <UserButton />
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={signIn}
                className="hidden sm:inline-flex items-center text-sm font-medium text-fg-2 hover:text-fg px-3 min-h-10 rounded-lg transition-colors cursor-pointer"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={signIn}
                className="inline-flex items-center bg-fg text-night text-sm font-medium px-4 min-h-10 rounded-lg hover:bg-white active:scale-[0.97] transition cursor-pointer"
              >
                Start free
              </button>
            </>
          )}
          <button
            type="button"
            className="md:hidden grid place-items-center w-11 h-11 -mr-2 text-fg cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="md:hidden px-4 pb-4">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center min-h-12 text-base text-fg border-b border-hair last:border-0"
            >
              {l.label}
            </a>
          ))}
          {!user && (
            <button
              type="button"
              onClick={signIn}
              className="mt-3 w-full min-h-12 rounded-lg border border-hair-2 text-fg font-medium cursor-pointer"
            >
              Log in
            </button>
          )}
        </nav>
      )}
    </header>
  );
};

export default LandingNav;
