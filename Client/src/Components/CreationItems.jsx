import { useState } from "react";
import { ChevronDown, FileText, Hash, Image, Target } from "lucide-react";
import { CopyButton, DownloadButton, Prose } from "./App/ui";

const TYPES = {
  article: { label: "Article", Icon: FileText },
  "blog-title": { label: "Blog titles", Icon: Hash },
  image: { label: "Image", Icon: Image },
  "resume-review": { label: "Resume review", Icon: FileText },
  "resume-match": { label: "Job match", Icon: Target },
};

const CreationItems = ({ item }) => {
  const [expanded, setExpanded] = useState(false);
  const type = TYPES[item.type] || { label: item.type, Icon: FileText };
  const isImage = item.type === "image";

  return (
    <li className="lp-raised rounded-xl overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((e) => !e)}
        aria-expanded={expanded}
        className="w-full flex items-center gap-4 px-4 sm:px-5 py-4 text-left hover:bg-white/[0.02] transition-colors cursor-pointer"
      >
        <span className="grid place-items-center w-9 h-9 rounded-lg bg-white/[0.05] shrink-0">
          <type.Icon className="w-4 h-4 text-fg-2" aria-hidden="true" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-sm text-fg truncate">{item.prompt}</span>
          <span className="block text-[13px] text-fg-3">
            {new Date(item.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
          </span>
        </span>
        <span className="hidden sm:inline text-xs font-medium px-2.5 py-1 rounded-md bg-white/[0.06] text-fg-2 shrink-0">
          {type.label}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-fg-3 shrink-0 transition-transform duration-300 ${expanded ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {expanded && (
        <div className="px-4 sm:px-5 pb-5 border-t border-hair pt-4">
          <div className="flex justify-end mb-3">
            {isImage ? <DownloadButton url={item.content} name={item.prompt} /> : <CopyButton text={item.content} />}
          </div>
          {isImage ? (
            <img src={item.content} alt={item.prompt} className="w-full max-w-md rounded-xl" />
          ) : (
            <Prose>{item.content}</Prose>
          )}
        </div>
      )}
    </li>
  );
};

export default CreationItems;
