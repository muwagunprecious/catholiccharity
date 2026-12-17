"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

export default function NewsletterSection() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("submitted");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-white border-t border-[#E5E7EB] py-14 lg:py-16"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-sm">
            <h2
              id="newsletter-heading"
              className="font-editorial text-2xl sm:text-3xl font-normal text-[#1F2937] mb-1.5"
            >
              Stay Connected
            </h2>
            <p className="text-sm text-[#4B5563]">
              Stories of hope and updates from communities nationwide.
            </p>
          </div>

          <div className="flex-1 max-w-2xl">
            {status === "submitted" ? (
              <div
                role="status"
                className="flex items-center gap-3 text-sm text-[#1F2937] bg-[#FAF9F5] border border-[#E5E7EB] px-5 py-4"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0E9384] shrink-0" />
                <span>
                  Thank you, {firstName}. Demo submission recorded locally
                  (not sent to Catholic Charities USA).
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <label htmlFor="newsletter-first-name" className="sr-only">
                    First Name
                  </label>
                  <input
                    id="newsletter-first-name"
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="First Name"
                    className="flex-1 border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#6B7280] rounded-[3px] focus:border-[#0E5A5A] focus:outline-none"
                  />

                  <label htmlFor="newsletter-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="flex-1 border border-[#D1D5DB] bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#6B7280] rounded-[3px] focus:border-[#0E5A5A] focus:outline-none"
                  />

                  <button
                    type="submit"
                    className="bg-[#23083A] hover:bg-[#351055] text-white text-xs font-semibold uppercase tracking-[0.14em] px-7 py-3.5 rounded-[3px] transition-colors shrink-0"
                  >
                    Subscribe
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 mt-2.5">
                  {status === "error" ? (
                    <p role="alert" className="text-xs text-red-700">
                      Please enter your first name and a valid email address.
                    </p>
                  ) : (
                    <p className="text-[11px] text-[#6B7280]">
                      Demo form only — submissions do not reach Catholic
                      Charities USA.{" "}
                      <Link
                        href="/privacy-policy"
                        className="underline hover:text-[#1F2937]"
                      >
                        Privacy Policy
                      </Link>
                    </p>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
