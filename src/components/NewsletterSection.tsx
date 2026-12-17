"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Mail } from "lucide-react";

export default function NewsletterSection() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = firstName.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName || !trimmedEmail || !trimmedEmail.includes("@")) {
      setStatus("error");
      setErrorMessage("Please enter your first name and a valid email address.");
      return;
    }

    setStatus("submitted");
    setErrorMessage("");
  };

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-[#DCE8F5]/55 border-t border-[#E5E7EB] py-16 lg:py-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7A5B2E] mb-3">
              Community Updates
            </p>
            <h2
              id="newsletter-heading"
              className="font-editorial text-3xl sm:text-4xl font-bold text-[#163B68] leading-tight mb-4"
            >
              Stay Connected. Stay Inspired.
            </h2>
            <p className="text-sm sm:text-base text-[#4B5563] leading-relaxed">
              Receive updates about humanitarian initiatives, community impact,
              and opportunities to make a difference.
            </p>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] p-7 sm:p-9">
            {status === "submitted" ? (
              <div
                role="status"
                className="flex items-start gap-3.5 text-[#1F2937]"
              >
                <CheckCircle2
                  className="w-6 h-6 text-[#2E7D6B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="space-y-2">
                  <p className="font-editorial text-xl font-bold text-[#163B68]">
                    Thank you, {firstName}.
                  </p>
                  <p className="text-sm text-[#4B5563] leading-relaxed">
                    Your preview submission has been recorded locally in this
                    demonstration session. Because this is an independent
                    website concept, no data is transmitted to Catholic
                    Charities USA. To subscribe to official newsletters, please
                    visit{" "}
                    <a
                      href="https://www.catholiccharitiesusa.org/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1E4E8C] underline"
                    >
                      catholiccharitiesusa.org
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setFirstName("");
                      setEmail("");
                      setStatus("idle");
                    }}
                    className="text-xs font-semibold uppercase tracking-wider text-[#1E4E8C] hover:text-[#163B68] pt-1"
                  >
                    Reset form
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="newsletter-first-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
                    >
                      First Name
                    </label>
                    <input
                      id="newsletter-first-name"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Your first name"
                      className="w-full border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1E4E8C] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="newsletter-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="newsletter-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#1F2937] placeholder:text-[#4B5563]/60 focus:border-[#1E4E8C] focus:outline-none"
                    />
                  </div>
                </div>

                {status === "error" && (
                  <p role="alert" className="text-xs text-red-700 font-medium">
                    {errorMessage}
                  </p>
                )}

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-7 py-3.5 transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>Subscribe</span>
                  </button>
                  <p className="text-[11px] text-[#4B5563] leading-relaxed max-w-sm">
                    Demo concept form only — submissions do not reach Catholic
                    Charities USA. Review our{" "}
                    <Link
                      href="/privacy-policy"
                      className="underline text-[#1E4E8C]"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
