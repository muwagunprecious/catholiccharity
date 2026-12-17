import type { Metadata } from "next";
import {
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { OFFICIAL_CONTACT, OFFICIAL_LINKS } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Verified official Catholic Charities USA contact information, giving inquiries, local agency assistance, and concept demonstration form.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Connect With Verified Official Channels"
        subtitle="Whether you are seeking local assistance, exploring verified giving options, or contacting Catholic Charities USA's national office, please use the independently verified contact details below."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Verified Official Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#F8FAFC] border border-[#E5E7EB] p-8 space-y-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7A5B2E] mb-2">
                    Verified Official Headquarters
                  </p>
                  <h2 className="font-editorial text-2xl font-bold text-[#163B68]">
                    {OFFICIAL_CONTACT.organization}
                  </h2>
                </div>

                <div className="space-y-4 text-sm text-[#4B5563]">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1F2937]">
                        Official Mailing Address
                      </p>
                      <p>
                        {OFFICIAL_CONTACT.addressLine1}
                        <br />
                        {OFFICIAL_CONTACT.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1F2937]">
                        General Inquiries Phone
                      </p>
                      <a
                        href={OFFICIAL_CONTACT.phoneHref}
                        className="text-[#1E4E8C] hover:underline"
                      >
                        {OFFICIAL_CONTACT.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-[#1E4E8C] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-[#1F2937]">
                        Official Email
                      </p>
                      <a
                        href={OFFICIAL_CONTACT.emailHref}
                        className="text-[#1E4E8C] hover:underline"
                      >
                        {OFFICIAL_CONTACT.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E5E7EB]">
                  <a
                    href={OFFICIAL_LINKS.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68]"
                  >
                    <span>Visit catholiccharitiesusa.org</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Giving Inquiries */}
              <div className="bg-white border border-[#E5E7EB] p-8 space-y-4">
                <div className="flex items-center gap-2 text-[#1E4E8C]">
                  <Heart className="w-5 h-5" />
                  <h3 className="font-editorial text-xl font-bold text-[#163B68]">
                    Giving Inquiries
                  </h3>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  This independent concept site does not process donations. To
                  make a verified contribution or inquire about planned giving,
                  please use the official Catholic Charities USA giving portal.
                </p>
                <a
                  href={OFFICIAL_LINKS.donate}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors"
                >
                  <span>Official Donation Page</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Find Local Help */}
              <div
                id="find-help"
                className="scroll-mt-28 bg-[#DCE8F5]/45 border border-[#DCE8F5] p-8 space-y-3"
              >
                <div className="flex items-center gap-2 text-[#163B68]">
                  <ShieldCheck className="w-5 h-5 text-[#2E7D6B]" />
                  <h3 className="font-editorial text-xl font-bold">
                    Looking for Local Assistance?
                  </h3>
                </div>
                <p className="text-sm text-[#4B5563] leading-relaxed">
                  Direct food, housing, utility, and immigration assistance is
                  provided locally. Locate your nearest diocesan agency on the
                  official website.
                </p>
                <a
                  href={OFFICIAL_LINKS.findHelp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4E8C] hover:text-[#163B68]"
                >
                  <span>Find a Local Agency</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Concept Contact Form */}
            <div className="lg:col-span-7">
              <div className="mb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-2">
                  Concept Demonstration Form
                </p>
                <h2 className="font-editorial text-3xl font-bold text-[#163B68]">
                  Send a Message
                </h2>
              </div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
