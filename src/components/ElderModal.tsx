"use client";

import { useState } from "react";
import Image from "next/image";
import type { Elder } from "@/lib/elders";

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-cream ml-0.5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

export default function ElderModal({
  elder,
  visible,
  onClose,
}: {
  elder: Elder;
  visible: boolean;
  onClose: () => void;
}) {
  const [shareLabel, setShareLabel] = useState("Share This Elder");

  async function handleShare() {
    const url = `${window.location.origin}${window.location.pathname}#${elder.id}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: elder.name, url });
      } catch {
        // user cancelled — no-op
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setShareLabel("Link Copied!");
      setTimeout(() => setShareLabel("Share This Elder"), 2000);
    } catch {
      // clipboard unavailable — no-op
    }
  }

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/80 sm:p-6 transition-opacity duration-300 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={elder.name}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative bg-forest-dark border border-moss/50 w-full h-full sm:h-auto sm:w-[85vw] sm:max-w-[900px] sm:max-h-[88vh] overflow-y-auto rounded-none sm:rounded-2xl px-6 py-10 sm:p-12 transition-all duration-300 ${
          visible ? "opacity-100 scale-100" : "opacity-0 scale-95"
        }`}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="fixed sm:absolute top-4 right-4 sm:top-6 sm:right-6 z-10 w-10 h-10 rounded-full bg-forest/80 hover:bg-forest text-cream flex items-center justify-center transition-colors duration-200"
        >
          <CloseIcon />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-2 border-moss mb-6 shrink-0">
            <Image
              src={elder.photo}
              alt={elder.name}
              fill
              sizes="176px"
              className="object-cover"
            />
          </div>

          <h3 className="font-heading text-3xl md:text-4xl text-cream leading-tight mb-2">
            {elder.name}
          </h3>
          <p className="text-stone font-body text-xs tracking-[0.15em] uppercase mb-6">
            {elder.descriptor}
          </p>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {elder.tags.map((tag) => (
              <span
                key={tag}
                className="bg-gold/90 text-forest-dark font-body text-[0.65rem] font-semibold tracking-wide uppercase px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>

          <p className="text-cream/80 font-body text-base leading-relaxed max-w-2xl mb-10 text-left sm:text-center">
            {elder.bio}
          </p>

          {elder.videoUrl ? (
            <div className="relative w-full aspect-video rounded-md overflow-hidden border border-moss/40 mb-10">
              <iframe
                src={elder.videoUrl}
                title={`${elder.name} video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          ) : (
            <div className="relative w-full aspect-video rounded-md overflow-hidden bg-black/60 border border-moss/40 flex flex-col items-center justify-center gap-2 mb-10">
              <div className="w-14 h-14 rounded-full bg-cream/10 flex items-center justify-center">
                <PlayIcon />
              </div>
              <p className="text-cream/50 font-body text-xs tracking-wide uppercase">
                Video coming soon
              </p>
            </div>
          )}

          <div className="w-full max-w-2xl text-left mb-10">
            <h4 className="font-heading text-xl text-cream mb-4">
              What {elder.id === "gail-lacroix" ? "She" : "He"} Cares About
            </h4>
            <ul className="flex flex-col gap-2">
              {elder.careAbout.map((item) => (
                <li
                  key={item}
                  className="text-cream/75 font-body text-sm leading-relaxed pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-gold"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-2xl text-left mb-10">
            <h4 className="font-heading text-xl text-cream mb-4">
              How to Connect
            </h4>
            <ul className="flex flex-col gap-2">
              {elder.connect.map((link) => (
                <li key={link.label} className="text-sm font-body">
                  {link.url ? (
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gold hover:text-cream transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <span className="text-cream/60">{link.label}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-2xl text-left mb-10">
            <h4 className="font-heading text-xl text-cream mb-4">
              How to Support
            </h4>
            <ul className="flex flex-col gap-2">
              {elder.support.map((item) => (
                <li
                  key={item}
                  className="text-cream/75 font-body text-sm leading-relaxed pl-5 relative before:content-['—'] before:absolute before:left-0 before:text-gold"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={handleShare}
            className="bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide uppercase px-8 py-4 rounded-sm transition-colors duration-300"
          >
            {shareLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
