"use client";

import { useState } from "react";
import { ELDERS, type Elder } from "@/lib/elders";

function CompactCard({ elder, onClick }: { elder: Elder; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="group relative aspect-[3/4] w-full overflow-hidden border border-border bg-[hsl(105,18%,9%)] text-left transition-all duration-300 hover:border-[#7c9c5b]/50"
    >
      <img
        src={elder.photo}
        alt={elder.name}
        className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-300"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f0a] via-[#0b0f0a]/20 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <p className="font-display text-lg text-foreground leading-tight mb-1">
          {elder.name}
        </p>
        <p className="text-foreground/45 font-sans text-[0.65rem] tracking-[0.15em] uppercase">
          {elder.title}
        </p>
      </div>
    </button>
  );
}

function ExpandedCard({ elder, onClose }: { elder: Elder; onClose: () => void }) {
  return (
    <div className="col-span-2 md:col-span-3 lg:col-span-4 border border-[#7c9c5b]/40 bg-[hsl(105,20%,8%)] p-6 md:p-10 flex flex-col gap-8">
      <div className="flex items-start justify-between gap-6">
        <div>
          {elder.location && (
            <p className="text-[#7c9c5b] text-[0.65rem] tracking-[0.3em] uppercase font-sans mb-2">
              {elder.location}
            </p>
          )}
          <h3 className="font-display text-3xl md:text-4xl text-foreground leading-tight">
            {elder.name}
          </h3>
          <p className="text-foreground/45 font-sans text-sm tracking-[0.1em] uppercase mt-2">
            {elder.title}
          </p>
        </div>
        <button
          onClick={onClose}
          aria-label="Close"
          className="shrink-0 text-foreground/40 hover:text-foreground/80 font-sans text-sm tracking-[0.15em] uppercase transition-colors duration-150"
        >
          Close ✕
        </button>
      </div>

      {elder.videoUrl && (
        <div className="relative w-full max-w-3xl" style={{ paddingBottom: "42%" }}>
          <iframe
            src={elder.videoUrl}
            title={elder.name}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      )}

      <p className="text-foreground/60 font-sans text-base leading-relaxed max-w-2xl">
        {elder.bio}
      </p>

      {elder.links.length > 0 && (
        <div className="flex flex-wrap gap-3">
          {elder.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border hover:border-[#7c9c5b]/60 text-foreground/60 hover:text-foreground font-sans text-xs tracking-[0.12em] uppercase px-4 py-2.5 transition-colors duration-150"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ElderGrid() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section
      id="elders"
      className="border-t border-border py-28 md:py-40 px-8 md:px-16 lg:px-24"
    >
      <div className="max-w-[90rem] mx-auto">
        <div className="mb-16 max-w-2xl">
          <p className="text-[#7c9c5b] text-[0.65rem] tracking-[0.35em] uppercase font-sans mb-5">
            The Fire Keepers
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-foreground mb-6">
            Meet the Elders.
          </h2>
          <p className="text-foreground/50 font-sans text-base leading-relaxed">
            Click a card to hear their story, watch our conversation, and find ways to
            connect with and support them directly.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {ELDERS.map((elder) =>
            elder.id === expandedId ? (
              <ExpandedCard
                key={elder.id}
                elder={elder}
                onClose={() => setExpandedId(null)}
              />
            ) : (
              <CompactCard
                key={elder.id}
                elder={elder}
                onClick={() => setExpandedId(elder.id)}
              />
            )
          )}
        </div>
      </div>
    </section>
  );
}
