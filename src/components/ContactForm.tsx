"use client";

import { useState } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";
import { OFFICIAL_CONTACT } from "@/data/siteData";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Inquiry");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes("@") || !message.trim()) {
      setError("Please complete your name, a valid email address, and your message.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="bg-white border border-[#E5E7EB] p-8 sm:p-10 space-y-4"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#2E7D6B] shrink-0 mt-0.5" />
          <div>
            <h3 className="font-editorial text-2xl font-bold text-[#163B68]">
              Demonstration Message Recorded
            </h3>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-2">
              Thank you, {name}. This form is operated solely as part of an
              independent website concept demonstration and does{" "}
              <strong>not</strong> transmit messages to Catholic Charities USA.
            </p>
            <p className="text-sm text-[#4B5563] leading-relaxed mt-3">
              To contact the official organization directly, please email{" "}
              <a
                href={OFFICIAL_CONTACT.emailHref}
                className="text-[#1E4E8C] underline font-medium"
              >
                {OFFICIAL_CONTACT.email}
              </a>{" "}
              or call{" "}
              <a
                href={OFFICIAL_CONTACT.phoneHref}
                className="text-[#1E4E8C] underline font-medium"
              >
                {OFFICIAL_CONTACT.phone}
              </a>
              .
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            setName("");
            setEmail("");
            setMessage("");
            setSubmitted(false);
          }}
          className="text-xs font-semibold uppercase tracking-wider text-[#1E4E8C] hover:text-[#163B68]"
        >
          Send another demonstration message
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border border-[#E5E7EB] p-8 sm:p-10">
      <div className="bg-[#F8FAFC] border border-[#DCE8F5] p-4 mb-6 flex items-start gap-3 text-xs text-[#4B5563] leading-relaxed">
        <Info className="w-4 h-4 text-[#1E4E8C] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-[#1F2937]">Form Operator Notice:</strong> This
          contact form is operated by the independent creator of this website
          concept for demonstration purposes. Messages submitted here are{" "}
          <strong>not</strong> delivered to Catholic Charities USA. For official
          inquiries, please use the verified contact details listed on this
          page.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
            >
              Full Name *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jane Doe"
              className="w-full border border-[#E5E7EB] px-4 py-3 text-sm text-[#1F2937] focus:border-[#1E4E8C] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
            >
              Email Address *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              className="w-full border border-[#E5E7EB] px-4 py-3 text-sm text-[#1F2937] focus:border-[#1E4E8C] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
          >
            Inquiry Topic
          </label>
          <select
            id="contact-topic"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            className="w-full border border-[#E5E7EB] bg-white px-4 py-3 text-sm text-[#1F2937] focus:border-[#1E4E8C] focus:outline-none"
          >
            <option>General Inquiry</option>
            <option>Program Information</option>
            <option>Volunteering &amp; Partnerships</option>
            <option>Website Concept Feedback</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-wider text-[#1F2937] mb-1.5"
          >
            Message *
          </label>
          <textarea
            id="contact-message"
            rows={5}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share your question or feedback (please do not include sensitive financial or personal data)..."
            className="w-full border border-[#E5E7EB] px-4 py-3 text-sm text-[#1F2937] focus:border-[#1E4E8C] focus:outline-none"
          />
        </div>

        {error && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#1E4E8C] hover:bg-[#163B68] text-white text-sm font-semibold uppercase tracking-wider px-7 py-3.5 transition-colors"
        >
          <Send className="w-4 h-4" aria-hidden="true" />
          <span>Submit Concept Inquiry</span>
        </button>
      </form>
    </div>
  );
}
