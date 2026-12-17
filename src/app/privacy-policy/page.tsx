import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { INDEPENDENT_DISCLAIMER, OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Privacy Policy & Accessibility",
  description:
    "Privacy disclosures, independent website concept notice, zero financial data collection policy, and accessibility commitments.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Policies & Transparency"
        title="Privacy Policy &amp; Accessibility"
        subtitle="Clear, transparent information about how this independent website concept operates, protects visitor privacy, and upholds web accessibility."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 text-[#4B5563] leading-relaxed">
          <div className="bg-[#F8FAFC] border border-[#DCE8F5] p-6 sm:p-8 text-sm text-[#1F2937]">
            <p className="font-semibold text-[#163B68] mb-2">
              Independent Project Notice
            </p>
            <p>{INDEPENDENT_DISCLAIMER}</p>
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
              1. No Financial or Donation Collection
            </h2>
            <p>
              This website does not collect, process, or store credit card
              numbers, bank account information, or any financial donations. All
              donation calls to action link directly to the verified official
              Catholic Charities USA giving portal at{" "}
              <a
                href={OFFICIAL_LINKS.donate}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E4E8C] underline break-all"
              >
                {OFFICIAL_LINKS.donate}
              </a>
              .
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
              2. Demonstration Forms &amp; Local Session Handling
            </h2>
            <p>
              The newsletter subscription form and contact inquiry form on this
              website operate strictly as interactive front-end demonstrations.
              Information entered into these forms is handled solely within your
              browser session and is not transmitted to Catholic Charities USA
              or any third-party marketing database.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
              3. External Links to Official Resources
            </h2>
            <p>
              External links pointing to{" "}
              <a
                href={OFFICIAL_LINKS.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#1E4E8C] underline"
              >
                www.catholiccharitiesusa.org
              </a>{" "}
              and verified official social media channels are governed by the
              respective privacy policies of Catholic Charities USA and those
              platforms. Visitors are encouraged to review the destination URL
              before submitting personal information.
            </p>
          </div>

          <div id="accessibility" className="scroll-mt-28 space-y-4 pt-6 border-t border-[#E5E7EB]">
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#163B68]">
              4. Accessibility Commitment
            </h2>
            <p>
              This website concept is built using semantic HTML5 landmarks,
              keyboard-navigable dropdown menus and mobile drawers, skip-to-content
              navigation, high-contrast typography adhering to WCAG 2.1 AA
              guidelines, descriptive alternative text for all documentary
              photographs, and full respect for{" "}
              <code className="text-xs bg-[#F8FAFC] px-1.5 py-0.5 border border-[#E5E7EB]">
                prefers-reduced-motion
              </code>{" "}
              settings.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
