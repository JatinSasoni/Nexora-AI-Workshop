import { Protect, useClerk, useUser } from "@clerk/clerk-react";
import {
  Eraser,
  Hash,
  House,
  Image,
  FileText,
  SquarePen,
  Scissors,
  Users,
  LogOut,
  Sparkles,
  Target,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const groups = [
  {
    label: null,
    items: [{ to: "/ai", label: "Dashboard", Icon: House }],
  },
  {
    label: "Write",
    items: [
      { to: "/ai/write-article", label: "Write article", Icon: SquarePen },
      { to: "/ai/blog-titles", label: "Blog titles", Icon: Hash },
      { to: "/ai/review-resume", label: "Review resume", Icon: FileText, premium: true },
      { to: "/ai/resume-match", label: "Match resume to job", Icon: Target, premium: true },
    ],
  },
  {
    label: "Images",
    items: [
      { to: "/ai/generate-images", label: "Generate image", Icon: Image, premium: true },
      { to: "/ai/remove-background", label: "Remove background", Icon: Eraser, premium: true },
      { to: "/ai/remove-object", label: "Remove object", Icon: Scissors, premium: true },
    ],
  },
  {
    label: "Account",
    items: [
      { to: "/ai/community", label: "Community", Icon: Users },
      { to: "/ai/plans", label: "Plans", Icon: Sparkles },
    ],
  },
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  return (
    <aside
      className={`${
        sidebar ? "translate-x-0" : "max-md:-translate-x-full"
      } w-64 shrink-0 bg-night-2 border-r border-hair flex flex-col justify-between max-md:absolute max-md:inset-y-0 max-md:left-0 z-20 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]`}
    >
      <nav aria-label="Tools" className="flex-1 overflow-y-auto px-3 py-5">
        {groups.map((g) => (
          <div key={g.label ?? "home"} className="mb-5">
            {g.label && <p className="px-3 mb-1.5 text-[13px] text-fg-3">{g.label}</p>}
            {g.items.map(({ to, label, Icon, premium }) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/ai"}
                onClick={() => setSidebar(false)}
                className={({ isActive }) =>
                  `group flex items-center gap-3 px-3 min-h-10 rounded-lg text-sm transition-colors ${
                    isActive ? "bg-white/[0.08] text-fg" : "text-fg-2 hover:bg-white/[0.04] hover:text-fg"
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-4 h-4 ${isActive ? "text-brand-light" : ""}`} aria-hidden="true" />
                    <span className="flex-1">{label}</span>
                    {premium && (
                      <Protect plan="premium" fallback={<span className="text-[11px] text-fg-3">Pro</span>}>
                        {null}
                      </Protect>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        ))}
      </nav>

      <Protect
        plan="premium"
        fallback={
          <div className="mx-3 mb-3 rounded-xl p-4 bg-brand/10 shadow-[0_0_0_1px_rgb(142_160_255/0.25)]">
            <p className="text-sm font-medium text-fg">Upgrade to Premium</p>
            <p className="mt-1 text-[13px] text-fg-2 leading-snug">
              Unlock image tools, resume review and unlimited writing.
            </p>
            <NavLink
              to="/ai/plans"
              onClick={() => setSidebar(false)}
              className="mt-3 flex items-center justify-center gap-2 min-h-9 rounded-lg bg-fg text-night text-sm font-medium hover:bg-white transition"
            >
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              See plans
            </NavLink>
          </div>
        }
      >
        {null}
      </Protect>

      <div className="border-t border-hair p-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => openUserProfile()}
          className="flex-1 min-w-0 flex items-center gap-3 p-2 rounded-lg text-left hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <img src={user.imageUrl} alt="" className="w-8 h-8 rounded-full" />
          <span className="min-w-0">
            <span className="block text-sm font-medium text-fg truncate">{user.fullName}</span>
            <span className="block text-[13px] text-fg-3">
              <Protect plan="premium" fallback="Free plan">
                Premium plan
              </Protect>
            </span>
          </span>
        </button>
        <button
          type="button"
          onClick={() => signOut()}
          aria-label="Sign out"
          className="grid place-items-center w-10 h-10 rounded-lg text-fg-3 hover:text-fg hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
