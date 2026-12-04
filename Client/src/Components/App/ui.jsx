import { useEffect, useRef, useState } from "react";
import Markdown from "react-markdown";
import { Link } from "react-router-dom";
import { Protect } from "@clerk/clerk-react";
import { Check, Copy, Download, Sparkles, Upload } from "lucide-react";
import { downloadImage } from "./download";

/* Shared building blocks for every tool page, in the same dark material as
   the landing page. Each tool keeps its own logic; only the UI lives here. */

/** Page header + two-column tool layout (input left, output right). */
export const ToolPage = ({ title, description, Icon, premium, children }) => (
  <div className="h-full overflow-y-auto">
    <div className="mx-auto max-w-6xl px-4 sm:px-8 py-8 sm:py-10">
      <header className="flex items-start gap-4">
        <span className="lp-raised grid place-items-center w-11 h-11 rounded-xl shrink-0">
          <Icon className="w-5 h-5 text-brand-light" aria-hidden="true" />
        </span>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-fg tracking-[-0.03em]">{title}</h1>
          <p className="mt-1 text-fg-2">{description}</p>
        </div>
      </header>
      {premium && (
        <Protect plan="premium" fallback={<UpgradeBanner />}>
          {null}
        </Protect>
      )}
      <div className="mt-8 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] items-start">{children}</div>
    </div>
  </div>
);

export const Panel = ({ title, children, className = "", as: Tag = "section", ...rest }) => (
  <Tag className={`lp-raised rounded-2xl p-5 sm:p-6 ${className}`} {...rest}>
    {title && <h2 className="text-[15px] font-semibold text-fg mb-5">{title}</h2>}
    {children}
  </Tag>
);

export const Label = ({ htmlFor, children, hint }) => (
  <div className="mb-2 flex items-baseline justify-between gap-3">
    <label htmlFor={htmlFor} className="text-sm font-medium text-fg">{children}</label>
    {hint && <span className="text-[13px] text-fg-3">{hint}</span>}
  </div>
);

const fieldClass =
  "w-full rounded-xl bg-night px-4 text-[15px] text-fg placeholder:text-fg-3 outline-none shadow-[0_0_0_1px_var(--color-hair-2)] focus:shadow-[0_0_0_1px_var(--color-brand-light),0_0_0_4px_rgb(142_160_255/0.15)] transition-shadow";

export const TextInput = (props) => <input {...props} className={`${fieldClass} min-h-12`} />;

export const TextArea = (props) => <textarea {...props} className={`${fieldClass} py-3 resize-none`} />;

/** A single-choice chip group on real radio inputs (keyboard and screen-reader friendly). */
export const ChipGroup = ({ legend, name, options, value, onChange }) => (
  <fieldset className="mt-6">
    <legend className="text-sm font-medium text-fg mb-2">{legend}</legend>
    <div className="flex flex-wrap gap-2">
      {options.map((o) => {
        const val = typeof o === "string" ? o : o.value;
        const label = typeof o === "string" ? o : o.label;
        return (
          <label key={val} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={val}
              checked={value === val}
              onChange={() => onChange(val)}
              className="peer sr-only"
            />
            <span className="inline-flex items-center min-h-9 px-3.5 rounded-lg text-[13px] text-fg-2 bg-white/[0.04] shadow-[0_0_0_1px_var(--color-hair)] transition-colors hover:text-fg peer-checked:bg-fg peer-checked:text-night peer-checked:shadow-none peer-focus-visible:outline-2 peer-focus-visible:outline-brand-light peer-focus-visible:outline-offset-2">
              {label}
            </span>
          </label>
        );
      })}
    </div>
  </fieldset>
);

/** Drag-and-drop or click-to-browse file picker. */
export const FileDrop = ({ id, accept, file, onFile, hint, required }) => {
  const [over, setOver] = useState(false);
  return (
    <div>
      <label
        htmlFor={id}
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          const f = e.dataTransfer.files?.[0];
          if (f) onFile(f);
        }}
        className={`flex flex-col items-center justify-center gap-2 text-center rounded-xl px-4 py-8 cursor-pointer transition-colors border border-dashed ${
          over ? "border-brand-light bg-brand/10" : "border-hair-2 bg-night hover:bg-white/[0.03]"
        }`}
      >
        <Upload className="w-5 h-5 text-fg-2" aria-hidden="true" />
        {file ? (
          <span className="text-sm text-fg break-all">{file.name}</span>
        ) : (
          <span className="text-sm text-fg-2">
            <span className="text-fg font-medium">Choose a file</span> or drag it here
          </span>
        )}
        <span className="text-[13px] text-fg-3">{hint}</span>
      </label>
      <input
        id={id}
        type="file"
        accept={accept}
        required={required && !file}
        onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])}
        className="sr-only"
      />
    </div>
  );
};

export const SubmitButton = ({ loading, Icon, children, loadingText = "Working…" }) => (
  <button
    type="submit"
    disabled={loading}
    className="mt-7 w-full inline-flex items-center justify-center gap-2 min-h-12 rounded-xl bg-fg text-night font-medium hover:bg-white active:scale-[0.98] transition disabled:opacity-60 disabled:cursor-wait cursor-pointer"
  >
    {loading ? (
      <span className="w-4 h-4 rounded-full border-2 border-night/30 border-t-night animate-spin" aria-hidden="true" />
    ) : (
      <Icon className="w-4 h-4" aria-hidden="true" />
    )}
    {loading ? loadingText : children}
  </button>
);

export const Toggle = ({ checked, onChange, children }) => (
  <label className="mt-6 flex items-center gap-3 cursor-pointer select-none">
    <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
    <span className="relative w-10 h-6 rounded-full bg-white/[0.12] transition-colors peer-checked:bg-brand peer-focus-visible:outline-2 peer-focus-visible:outline-brand-light peer-focus-visible:outline-offset-2 after:absolute after:top-1 after:left-1 after:w-4 after:h-4 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-4" />
    <span className="text-sm text-fg">{children}</span>
  </label>
);

/** Output panel: empty state, waiting skeleton, live streaming text, or the result with actions. */
export const OutputPanel = ({ title, Icon, loading, hasResult, empty, actions, busyLabel = "Writing…", children }) => (
  <Panel className="min-h-[420px] flex flex-col">
    <div className="flex items-center justify-between gap-3 mb-5">
      <h2 className="text-[15px] font-semibold text-fg">{title}</h2>
      {hasResult && !loading && <div className="flex gap-2">{actions}</div>}
      {hasResult && loading && busyLabel && (
        <span className="inline-flex items-center gap-2 text-[13px] text-brand-light" aria-live="polite">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-light animate-pulse" aria-hidden="true" />
          {busyLabel}
        </span>
      )}
    </div>
    {loading && !hasResult ? (
      <div className="flex-1 space-y-3" aria-live="polite">
        <span className="sr-only">Generating…</span>
        {[92, 78, 85, 60].map((w) => (
          <div key={w} className="h-3 rounded-full bg-white/[0.06] animate-pulse" style={{ width: `${w}%` }} />
        ))}
      </div>
    ) : hasResult ? (
      <div className="flex-1 min-h-0">{children}</div>
    ) : (
      <div className="flex-1 grid place-items-center text-center px-6">
        <div>
          <span className="mx-auto grid place-items-center w-12 h-12 rounded-full bg-white/[0.05]">
            <Icon className="w-5 h-5 text-fg-3" aria-hidden="true" />
          </span>
          <p className="mt-4 text-sm text-fg-2 max-w-[32ch]">{empty}</p>
        </div>
      </div>
    )}
  </Panel>
);

const actionClass =
  "inline-flex items-center gap-1.5 min-h-9 px-3 rounded-lg text-[13px] text-fg-2 bg-white/[0.05] hover:bg-white/[0.1] hover:text-fg transition-colors cursor-pointer";

export const CopyButton = ({ text }) => {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={actionClass}
      onClick={async () => {
        await navigator.clipboard.writeText(text);
        setDone(true);
        setTimeout(() => setDone(false), 1600);
      }}
    >
      {done ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
      {done ? "Copied" : "Copy"}
    </button>
  );
};

/** Saves the image to the device (works for cross-origin Cloudinary URLs). */
export const DownloadButton = ({ url, name, label = "Download" }) => {
  const [busy, setBusy] = useState(false);
  return (
    <button
      type="button"
      disabled={busy}
      className={`${actionClass} disabled:opacity-60 disabled:cursor-wait`}
      onClick={async (e) => {
        e.stopPropagation();
        setBusy(true);
        await downloadImage(url, name);
        setBusy(false);
      }}
    >
      {busy ? (
        <span className="w-3.5 h-3.5 rounded-full border-2 border-fg-3 border-t-fg animate-spin" aria-hidden="true" />
      ) : (
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
      )}
      {busy ? "Saving…" : label}
    </button>
  );
};

/** Markdown styled for the dark theme (replaces the old `reset-tw` hack). */
export const Prose = ({ children, follow = false }) => {
  const ref = useRef(null);
  // While streaming, keep the newest text in view unless the reader scrolled up.
  useEffect(() => {
    const el = ref.current;
    if (!follow || !el) return;
    const nearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
    if (nearBottom) el.scrollTop = el.scrollHeight;
  }, [children, follow]);

  return (
    <div ref={ref} className="md max-h-[560px] overflow-y-auto pr-1">
      <Markdown>{children}</Markdown>
    </div>
  );
};

/** Shown to free users on premium-only tools, before they hit the paywall. */
export const UpgradeBanner = () => (
  <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4 justify-between rounded-2xl px-5 py-4 bg-brand/10 shadow-[0_0_0_1px_rgb(142_160_255/0.25)]">
    <p className="flex items-start gap-3 text-sm text-fg">
      <Sparkles className="w-4 h-4 mt-0.5 text-brand-light shrink-0" aria-hidden="true" />
      <span>
        This tool is part of Premium. You can look around, but generating needs an upgrade.
      </span>
    </p>
    <Link
      to="/ai/plans"
      className="shrink-0 inline-flex items-center justify-center min-h-10 px-4 rounded-xl bg-fg text-night text-sm font-medium hover:bg-white transition"
    >
      See plans
    </Link>
  </div>
);

/**
 * Image output with a ChatGPT-style progress state.
 * The services don't report real progress, so the percentage is an estimate:
 * it eases toward 95% over roughly `expectedMs`, holds near the top while the
 * finished file downloads, and only shows 100% once the image has loaded.
 */
export const GeneratedImage = ({ src, alt, loading, expectedMs = 12000, label = "Generating image", className = "" }) => {
  const [progress, setProgress] = useState(0);
  const [loadedSrc, setLoadedSrc] = useState(null);
  const waiting = loading || (src && loadedSrc !== src);

  useEffect(() => {
    if (!waiting) return;
    const started = performance.now();
    const tau = expectedMs / 3; // ~95% at expectedMs
    const id = setInterval(() => {
      const t = performance.now() - started;
      // Fast at first, slowing down; never passes 95% until the image is ready.
      setProgress((p) => Math.max(p, Math.min(95, 95 * (1 - Math.exp(-t / tau)))));
    }, 120);
    return () => clearInterval(id);
  }, [waiting, expectedMs]);

  // Reset for each new request.
  useEffect(() => {
    if (loading) {
      setProgress(0);
      setLoadedSrc(null);
    }
  }, [loading]);

  const pct = waiting ? Math.floor(progress) : 100;

  return (
    <div className={`relative overflow-hidden rounded-xl bg-night aspect-square ${className}`}>
      {src && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoadedSrc(src)}
          className={`absolute inset-0 w-full h-full object-contain transition-[filter,opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
            waiting ? "opacity-0 blur-2xl scale-105" : "opacity-100 blur-0 scale-100"
          }`}
        />
      )}

      {waiting && (
        <div className="absolute inset-0 flex flex-col justify-end p-5" role="status" aria-live="polite">
          {/* Shimmering placeholder */}
          <div
            aria-hidden="true"
            className="absolute inset-0 animate-[lp-shimmer_1.8s_ease-in-out_infinite] bg-[length:200%_100%] bg-[linear-gradient(110deg,rgb(255_255_255/0.02)_30%,rgb(142_160_255/0.12)_50%,rgb(255_255_255/0.02)_70%)]"
          />
          <div className="relative">
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-sm text-fg-2">{label}…</span>
              <span className="font-display text-3xl font-semibold text-fg tabular-nums">{pct}%</span>
            </div>
            <div className="mt-3 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
              <div
                className="h-full rounded-full bg-brand-light transition-[width] duration-300 ease-out"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
