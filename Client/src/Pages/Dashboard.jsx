import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Eraser, FileText, Hash, Image, Scissors, SquarePen, Target } from "lucide-react";
import { Protect, useAuth, useUser } from "@clerk/clerk-react";
import { toast } from "react-hot-toast";
import CreationItems from "../Components/CreationItems";
import api from "../../api/axios";
import { errorMessage } from "../Components/App/errorMessage";

const QUICK = [
  { to: "/ai/write-article", label: "Write article", Icon: SquarePen },
  { to: "/ai/blog-titles", label: "Blog titles", Icon: Hash },
  { to: "/ai/generate-images", label: "Generate image", Icon: Image },
  { to: "/ai/remove-background", label: "Remove background", Icon: Eraser },
  { to: "/ai/remove-object", label: "Remove object", Icon: Scissors },
  { to: "/ai/review-resume", label: "Review resume", Icon: FileText },
  { to: "/ai/resume-match", label: "Match resume to job", Icon: Target },
];

const greeting = () => {
  const h = new Date().getHours();
  return h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
};

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth();
  const { user } = useUser();

  const getDashBoardData = useCallback(async () => {
    try {
      const { data } = await api.get("/api/user/get-user-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) {
        // Newest first (the API returns oldest first).
        setCreations([...data.creations].reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (user) getDashBoardData();
  }, [user, getDashBoardData]);

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-8 sm:py-10">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-fg tracking-[-0.035em]">
          {greeting()}, {user?.firstName || "there"}
        </h1>
        <p className="mt-2 text-fg-2">What do you want to make today?</p>

        <dl className="mt-8 grid grid-cols-2 gap-px rounded-2xl overflow-hidden bg-hair max-w-xl">
          <div className="bg-night-2 px-5 py-5">
            <dt className="text-[13px] text-fg-3">Total creations</dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-fg">{loading ? "–" : creations.length}</dd>
          </div>
          <div className="bg-night-2 px-5 py-5">
            <dt className="flex items-center justify-between gap-3 text-[13px] text-fg-3">
              Plan
              <Protect
                plan="premium"
                fallback={
                  <Link to="/ai/plans" className="text-brand-light font-medium hover:underline underline-offset-4">
                    Upgrade
                  </Link>
                }
              >
                {null}
              </Protect>
            </dt>
            <dd className="mt-1 font-display text-3xl font-semibold text-fg">
              <Protect plan="premium" fallback="Free">Premium</Protect>
            </dd>
          </div>
        </dl>

        <h2 className="mt-12 text-sm font-medium text-fg">Start something new</h2>
        <ul className="mt-3 grid grid-cols-2 md:grid-cols-3 gap-3">
          {QUICK.map(({ to, label, Icon }) => (
            <li key={to}>
              <Link
                to={to}
                className="lp-raised group flex items-center gap-3 rounded-xl px-4 min-h-14 text-sm text-fg-2 hover:text-fg hover:bg-night-3 transition-colors"
              >
                <Icon className="w-4 h-4 text-fg-3 group-hover:text-brand-light transition-colors" aria-hidden="true" />
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <h2 className="mt-12 text-sm font-medium text-fg">Recent creations</h2>
        {loading ? (
          <div className="mt-3 space-y-3" aria-live="polite">
            <span className="sr-only">Loading your creations…</span>
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-[68px] rounded-xl bg-white/[0.04] animate-pulse" />
            ))}
          </div>
        ) : creations.length === 0 ? (
          <div className="mt-3 lp-raised rounded-2xl px-6 py-12 text-center">
            <p className="text-fg">Nothing here yet.</p>
            <p className="mt-1 text-sm text-fg-2">Everything you generate is saved here with its prompt.</p>
            <Link
              to="/ai/write-article"
              className="mt-6 inline-flex items-center gap-2 min-h-11 px-5 rounded-xl bg-fg text-night text-sm font-medium hover:bg-white transition"
            >
              <SquarePen className="w-4 h-4" aria-hidden="true" />
              Write your first article
            </Link>
          </div>
        ) : (
          <ul className="mt-3 space-y-3">
            {creations.map((item) => (
              <CreationItems key={item._id || item.id} item={item} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
