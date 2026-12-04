import { Reveal } from "./motion";
import { PricingTable } from "@clerk/clerk-react";
import { Check, Minus } from "lucide-react";

const ROWS = [
  ["Write article", true, true],
  ["Blog titles", true, true],
  ["Generations", "10 in total", "No limit"],
  ["Generate image", false, true],
  ["Remove background", false, true],
  ["Remove object", false, true],
  ["Review resume", false, true],
  ["Dashboard and Community", true, true],
];

const Cell = ({ v }) =>
  typeof v === "string" ? (
    <span className="text-fg">{v}</span>
  ) : v ? (
    <>
      <Check className="w-4 h-4 text-brand-light inline" aria-hidden="true" />
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <Minus className="w-4 h-4 text-fg-3/60 inline" aria-hidden="true" />
      <span className="sr-only">Not included</span>
    </>
  );

// Clerk's own pricing table, dressed in the page's materials. The price shown
// is always the one configured in Clerk Billing, never hard-coded here.
const clerkAppearance = {
  variables: {
    colorBackground: "#0a0e1c",
    colorText: "#f4f6ff",
    colorTextSecondary: "#a2aac6",
    colorPrimary: "#f4f6ff",
    colorTextOnPrimaryBackground: "#05070f",
    colorNeutral: "#ffffff",
    colorInputBackground: "#10162a",
    colorInputText: "#f4f6ff",
    fontFamily: "Geist, system-ui, sans-serif",
    borderRadius: "0.875rem",
  },
};

const Pricing = () => (
  <section id="pricing" aria-labelledby="pricing-title" className="mx-auto max-w-[1600px] px-5 sm:px-10 xl:px-16 mt-32 sm:mt-44 scroll-mt-20">
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <Reveal as="h2" from="left" id="pricing-title" className="lg:col-span-6 font-display text-4xl sm:text-5xl font-semibold text-fg tracking-[-0.035em] leading-[1.02]">
        Start free, upgrade when you need images
      </Reveal>
      <p className="lg:col-span-5 lg:col-start-8 text-fg-2 leading-relaxed max-w-[44ch]">
        The free plan covers writing. Premium adds the image and resume tools
        and removes the generation limit. Change or cancel any time from your
        profile.
      </p>
    </div>

    <Reveal from="scale" className="mt-14 mx-auto max-w-[860px]">
      <PricingTable appearance={clerkAppearance} />
    </Reveal>

    <div className="mt-24 grid gap-8 lg:grid-cols-12">
      <h3 className="lg:col-span-4 font-display text-2xl sm:text-3xl font-semibold text-fg tracking-[-0.025em]">
        What each plan unlocks
      </h3>
      <Reveal as="div" from="right" className="lg:col-span-8 lp-raised rounded-2xl p-2">
        <table className="w-full text-left text-[15px]">
          <caption className="sr-only">What each plan includes</caption>
          <thead>
            <tr className="text-[13px] text-fg-3">
              <th scope="col" className="font-normal px-5 pt-4 pb-3">Tool</th>
              <th scope="col" className="font-medium px-5 pt-4 pb-3 text-fg w-28">Free</th>
              <th scope="col" className="font-medium px-5 pt-4 pb-3 text-fg w-28">Premium</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([name, free, premium]) => (
              <tr key={name} className="border-t border-hair">
                <th scope="row" className="px-5 py-3.5 font-normal text-fg-2">{name}</th>
                <td className="px-5 py-3.5"><Cell v={free} /></td>
                <td className="px-5 py-3.5"><Cell v={premium} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Reveal>
    </div>
  </section>
);

export default Pricing;
