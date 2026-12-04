import { useEffect, useState } from "react";
import { ArrowRight, Check, Target, X } from "lucide-react";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import api from "../../api/axios";
import {
  CopyButton,
  FileDrop,
  Label,
  OutputPanel,
  Panel,
  SubmitButton,
  TextArea,
  ToolPage,
} from "../Components/App/ui";
import { errorMessage } from "../Components/App/errorMessage";

const MAX_BYTES = 5 * 1024 * 1024;
const MIN_JD = 100;

const STAGES = ["Reading your resume", "Comparing it with the job", "Writing suggestions"];

const band = (score) =>
  score >= 75
    ? { label: "Strong match", color: "#4ade80" }
    : score >= 50
      ? { label: "Partial match", color: "#fbbf24" }
      : { label: "Weak match", color: "#f87171" };

/** Circular score gauge. */
const ScoreRing = ({ score }) => {
  const { label, color } = band(score);
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="flex items-center gap-5">
      <div className="relative w-32 h-32 shrink-0">
        <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
          <circle cx="60" cy="60" r={r} fill="none" stroke="rgb(255 255 255 / 0.08)" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r={r}
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={c}
            strokeDashoffset={c * (1 - score / 100)}
            className="transition-[stroke-dashoffset] duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <span className="font-display text-4xl font-semibold text-fg tabular-nums">
            {score}
            <span className="sr-only"> out of 100</span>
          </span>
        </div>
      </div>
      <div>
        <p className="text-sm text-fg-3">Match score</p>
        <p className="font-display text-2xl font-semibold" style={{ color }}>{label}</p>
      </div>
    </div>
  );
};

const Chips = ({ items, tone }) =>
  items.length === 0 ? (
    <p className="text-sm text-fg-3">None</p>
  ) : (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className={`inline-flex items-center gap-1.5 text-[13px] px-2.5 py-1 rounded-lg ${
            tone === "good" ? "bg-emerald-400/10 text-emerald-300" : "bg-amber-400/10 text-amber-300"
          }`}
        >
          {tone === "good" ? <Check className="w-3.5 h-3.5" aria-hidden="true" /> : <X className="w-3.5 h-3.5" aria-hidden="true" />}
          {s}
        </li>
      ))}
    </ul>
  );

const Block = ({ title, children, action }) => (
  <section className="pt-6 mt-6 border-t border-hair">
    <div className="flex items-center justify-between gap-3 mb-3">
      <h3 className="text-sm font-semibold text-fg">{title}</h3>
      {action}
    </div>
    {children}
  </section>
);

const Report = ({ report }) => (
  <div className="max-h-[720px] overflow-y-auto pr-1">
    <ScoreRing score={report.score} />
    {report.verdict && <p className="mt-5 text-fg leading-relaxed">{report.verdict}</p>}

    <Block title="Skills the job wants that your resume shows">
      <Chips items={report.matched_skills} tone="good" />
    </Block>
    <Block title="Missing from your resume">
      <Chips items={report.missing_skills} tone="missing" />
    </Block>

    {report.bullet_rewrites.length > 0 && (
      <Block title="Bullet points to rewrite">
        <ul className="space-y-3">
          {report.bullet_rewrites.map((b) => (
            <li key={b.original} className="rounded-xl bg-night p-4">
              <p className="text-[13px] text-fg-3 line-through decoration-fg-3/40">{b.original}</p>
              <div className="mt-2 flex items-start gap-2">
                <ArrowRight className="w-4 h-4 mt-0.5 text-brand-light shrink-0" aria-hidden="true" />
                <p className="text-sm text-fg leading-relaxed flex-1">{b.improved}</p>
                <CopyButton text={b.improved} />
              </div>
              <p className="mt-2 text-[13px] text-fg-2">{b.reason}</p>
            </li>
          ))}
        </ul>
      </Block>
    )}

    {report.summary_suggestion && (
      <Block title="Tailored summary" action={<CopyButton text={report.summary_suggestion} />}>
        <p className="text-sm text-fg-2 leading-relaxed">{report.summary_suggestion}</p>
      </Block>
    )}

    {report.next_steps.length > 0 && (
      <Block title="Before you apply">
        <ol className="list-decimal pl-5 space-y-1.5 text-sm text-fg-2 marker:text-fg-3">
          {report.next_steps.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ol>
      </Block>
    )}
  </div>
);

const ResumeMatch = () => {
  const [resume, setResume] = useState(null);
  const [jd, setJd] = useState("");
  const [loading, setLoading] = useState(false);
  const [stage, setStage] = useState(0);
  const [report, setReport] = useState(null);
  const { getToken } = useAuth();

  // Cycle the status line while the report is being written.
  useEffect(() => {
    if (!loading) return;
    setStage(0);
    const id = setInterval(() => setStage((s) => Math.min(s + 1, STAGES.length - 1)), 3500);
    return () => clearInterval(id);
  }, [loading]);

  const pickFile = (file) => {
    if (file.type !== "application/pdf") return toast.error("Upload a PDF file.");
    if (file.size > MAX_BYTES) return toast.error("That PDF is over 5 MB. Try a smaller file.");
    setResume(file);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!resume) return toast.error("Choose your resume first.");
    if (jd.trim().length < MIN_JD) return toast.error("Paste the full job description (at least 100 characters).");
    try {
      setLoading(true);
      setReport(null);
      const formData = new FormData();
      formData.append("resume", resume);
      formData.append("jobDescription", jd.trim());
      const { data } = await api.post("/api/ai/resume-match", formData, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });
      if (data.success) setReport(data.report);
      else toast.error(data.message);
    } catch (error) {
      toast.error(errorMessage(error));
    } finally {
      setLoading(false);
    }
  };

  const jdCount = jd.trim().length;

  return (
    <ToolPage
      premium
      title="Match resume to job"
      description="See how well your resume fits a job ad, what's missing, and how to tailor it. Premium plan."
      Icon={Target}
    >
      <Panel as="form" onSubmit={onSubmit}>
        <Label htmlFor="resume">Resume</Label>
        <FileDrop id="resume" accept="application/pdf" file={resume} onFile={pickFile} hint="PDF only, up to 5 MB" required />

        <div className="mt-6">
          <Label htmlFor="jd" hint={`${jdCount.toLocaleString()} characters`}>
            Job description
          </Label>
          <TextArea
            id="jd"
            rows={10}
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            maxLength={12000}
            placeholder="Paste the full job ad: responsibilities, requirements, nice-to-haves…"
            aria-describedby="jd-hint"
            required
          />
          <p id="jd-hint" className="mt-2 text-[13px] text-fg-3">
            At least 100 characters. The more complete the ad, the better the match.
          </p>
        </div>

        <SubmitButton loading={loading} Icon={Target} loadingText={`${STAGES[stage]}…`}>
          Match resume
        </SubmitButton>
      </Panel>

      <OutputPanel
        title="Match report"
        Icon={Target}
        loading={loading}
        hasResult={!!report}
        empty="Upload your resume and paste a job description. Your score, missing skills and rewrites appear here."
      >
        {report && <Report report={report} />}
      </OutputPanel>
    </ToolPage>
  );
};

export default ResumeMatch;
