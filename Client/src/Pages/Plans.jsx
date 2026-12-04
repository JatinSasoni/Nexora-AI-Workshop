import { PricingTable, Protect } from "@clerk/clerk-react";
import { Check, Sparkles } from "lucide-react";

const PREMIUM_ADDS = [
  "Generate image, in seven styles",
  "Remove background",
  "Remove object",
  "Review resume",
  "Match your resume to any job description",
  "No limit on articles and blog titles",
];

/** In-app upgrade page. Prices and checkout come from Clerk Billing. */
const Plans = () => (
  <div className="h-full overflow-y-auto">
    <div className="mx-auto max-w-5xl px-4 sm:px-8 py-8 sm:py-10">
      <header className="flex items-start gap-4">
        <span className="lp-raised grid place-items-center w-11 h-11 rounded-xl shrink-0">
          <Sparkles className="w-5 h-5 text-brand-light" aria-hidden="true" />
        </span>
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-fg tracking-[-0.03em]">Plans</h1>
          <p className="mt-1 text-fg-2">
            <Protect plan="premium" fallback="You're on the Free plan. Upgrade to unlock every tool.">
              You're on Premium. Every tool is unlocked.
            </Protect>
          </p>
        </div>
      </header>

      <Protect plan="premium" fallback={
        <section className="mt-8 lp-raised rounded-2xl p-5 sm:p-6">
          <h2 className="text-[15px] font-semibold text-fg">What Premium adds</h2>
          <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {PREMIUM_ADDS.map((item) => (
              <li key={item} className="flex items-center gap-2.5 text-sm text-fg-2">
                <Check className="w-4 h-4 text-brand-light shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </section>
      }>
        {null}
      </Protect>

      <div className="mt-8">
        <PricingTable />
      </div>
      <p className="mt-6 text-sm text-fg-3">
        Billing is handled by Clerk. You can change or cancel your plan any time from your profile.
      </p>
    </div>
  </div>
);

export default Plans;
