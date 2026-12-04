import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth, useUser } from "@clerk/clerk-react";
import { Heart, Image, Users } from "lucide-react";
import { toast } from "react-hot-toast";
import api from "../../api/axios";
import { errorMessage } from "../Components/App/errorMessage";
import { DownloadButton } from "../Components/App/ui";

const Community = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useUser();
  const { getToken } = useAuth();

  const fetchCreations = useCallback(async () => {
    try {
      const { data } = await api.get("/api/user/get-published-creation", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) setCreations([...data.publishedCreations].reverse());
      else toast.error(data.message);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  }, [getToken]);

  useEffect(() => {
    if (user) fetchCreations();
  }, [user, fetchCreations]);

  const imageLikeToggle = async (id) => {
    // Update the heart immediately; roll back if the server disagrees.
    const before = creations;
    setCreations((list) =>
      list.map((c) =>
        c._id === id
          ? {
              ...c,
              likes: c.likes.includes(user.id) ? c.likes.filter((u) => u !== user.id) : [...c.likes, user.id],
            }
          : c
      )
    );
    try {
      const { data } = await api.post(
        "/api/user/toggle-like-creation",
        { id },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );
      if (!data.success) {
        setCreations(before);
        toast.error(data.message);
      }
    } catch (error) {
      setCreations(before);
      toast.error(errorMessage(error));
    }
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="mx-auto max-w-6xl px-4 sm:px-8 py-8 sm:py-10">
        <header className="flex items-start gap-4">
          <span className="lp-raised grid place-items-center w-11 h-11 rounded-xl shrink-0">
            <Users className="w-5 h-5 text-brand-light" aria-hidden="true" />
          </span>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-fg tracking-[-0.03em]">Community</h1>
            <p className="mt-1 text-fg-2">Images members chose to publish. Like the ones you enjoy.</p>
          </div>
        </header>

        {loading ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="aspect-square rounded-2xl bg-white/[0.04] animate-pulse" />
            ))}
          </div>
        ) : creations.length === 0 ? (
          <div className="mt-8 lp-raised rounded-2xl px-6 py-12 text-center">
            <p className="text-fg">No public images yet.</p>
            <p className="mt-1 text-sm text-fg-2">
              Turn on “Make this image public” when you generate one and it appears here.
            </p>
            <Link
              to="/ai/generate-images"
              className="mt-6 inline-flex items-center gap-2 min-h-11 px-5 rounded-xl bg-fg text-night text-sm font-medium hover:bg-white transition"
            >
              <Image className="w-4 h-4" aria-hidden="true" />
              Generate an image
            </Link>
          </div>
        ) : (
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {creations.map((creation) => {
              const liked = creation.likes.includes(user.id);
              return (
                <li key={creation._id} className="group">
                  <div className="overflow-hidden rounded-2xl ring-1 ring-hair">
                    <img
                      src={creation.content}
                      alt={creation.prompt}
                      loading="lazy"
                      className="w-full aspect-square object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <p className="text-sm text-fg-2 line-clamp-2">{creation.prompt}</p>
                    <div className="shrink-0 flex items-center gap-1">
                    <DownloadButton url={creation.content} name={creation.prompt} label="Save" />
                    <button
                      type="button"
                      onClick={() => imageLikeToggle(creation._id)}
                      aria-pressed={liked}
                      aria-label={liked ? "Unlike" : "Like"}
                      className="shrink-0 inline-flex items-center gap-1.5 min-h-9 px-2.5 rounded-lg text-sm text-fg-2 hover:bg-white/[0.06] transition-colors cursor-pointer"
                    >
                      <Heart
                        className={`w-4 h-4 transition-transform active:scale-125 ${liked ? "fill-red-500 text-red-500" : ""}`}
                        aria-hidden="true"
                      />
                      {creation.likes.length}
                    </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default Community;
