"use client";

import { useState } from "react";
import FadeIn from "@/components/FadeIn";

const inputClasses =
  "w-full bg-forest-dark border border-moss/50 focus:border-gold rounded-sm px-4 py-3 text-cream placeholder:text-stone/70 font-body text-sm outline-none transition-colors duration-200";

export default function Nominate() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="nominate" className="bg-forest py-24 md:py-36 px-6 md:px-10">
      <FadeIn className="max-w-2xl mx-auto text-center">
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-cream mb-5">
          Know an Elder Worth Honoring?
        </h2>
        <p className="text-cream/70 font-body text-base md:text-lg leading-relaxed mb-12">
          The Wisdom Fire grows one conversation at a time. If there is an
          elder in your community whose story deserves to be heard —
          nominate them here.
        </p>

        {submitted ? (
          <div className="bg-forest-dark border border-gold/50 rounded-lg px-8 py-10">
            <p className="font-heading italic text-xl text-cream">
              Your nomination has been received. Thank you for tending the
              fire.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-left">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="your-name"
                  className="block text-cream/70 font-body text-xs tracking-[0.15em] uppercase mb-2"
                >
                  Your Name
                </label>
                <input
                  id="your-name"
                  name="your-name"
                  type="text"
                  required
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="your-email"
                  className="block text-cream/70 font-body text-xs tracking-[0.15em] uppercase mb-2"
                >
                  Your Email
                </label>
                <input
                  id="your-email"
                  name="your-email"
                  type="email"
                  required
                  className={inputClasses}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="elder-name"
                  className="block text-cream/70 font-body text-xs tracking-[0.15em] uppercase mb-2"
                >
                  Elder Name
                </label>
                <input
                  id="elder-name"
                  name="elder-name"
                  type="text"
                  required
                  className={inputClasses}
                />
              </div>
              <div>
                <label
                  htmlFor="elder-location"
                  className="block text-cream/70 font-body text-xs tracking-[0.15em] uppercase mb-2"
                >
                  Elder Location
                </label>
                <input
                  id="elder-location"
                  name="elder-location"
                  type="text"
                  required
                  className={inputClasses}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="why-elder"
                className="block text-cream/70 font-body text-xs tracking-[0.15em] uppercase mb-2"
              >
                Why this elder — what have they dedicated their life to and
                why should their story be told?
              </label>
              <textarea
                id="why-elder"
                name="why-elder"
                rows={5}
                required
                className={`${inputClasses} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mt-2 bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide uppercase px-8 py-4 rounded-sm transition-colors duration-300 self-center"
            >
              Nominate This Elder
            </button>
          </form>
        )}
      </FadeIn>
    </section>
  );
}
