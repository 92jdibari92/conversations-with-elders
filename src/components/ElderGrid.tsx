"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import ElderModal from "@/components/ElderModal";
import { ELDERS, type Elder } from "@/lib/elders";

function ElderCard({
  elder,
  onOpen,
}: {
  elder: Elder;
  onOpen: () => void;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group bg-forest-dark border border-moss/50 rounded-xl overflow-hidden flex flex-col text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-xl hover:shadow-black/30"
    >
      <div className="relative w-full aspect-square shrink-0">
        <Image
          src={elder.photo}
          alt={elder.name}
          fill
          sizes="(min-width: 768px) 45vw, 90vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col items-center px-6 py-8 flex-1">
        <h3 className="font-heading text-2xl md:text-3xl text-cream leading-tight mb-4">
          {elder.name}
        </h3>

        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {elder.tags.map((tag) => (
            <span
              key={tag}
              className="bg-gold/90 text-forest-dark font-body text-[0.65rem] font-semibold tracking-wide uppercase px-3 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        <blockquote className="font-heading italic text-cream/70 text-base leading-relaxed mb-8 max-w-md">
          &ldquo;{elder.quote}&rdquo;
        </blockquote>

        {elder.videoUrl && (
          <div className="relative w-full aspect-video rounded-md overflow-hidden border border-moss/40 mb-8">
            <iframe
              src={elder.videoUrl}
              title={`${elder.name} video snippet`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          </div>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onOpen();
          }}
          className="mt-auto bg-gold hover:bg-gold/85 text-cream font-body text-sm font-medium tracking-wide uppercase px-6 py-3 rounded-sm transition-colors duration-300"
        >
          Meet {elder.shortName}
        </button>
      </div>
    </div>
  );
}

export default function ElderGrid() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  function openModal(id: string) {
    setActiveId(id);
    requestAnimationFrame(() => requestAnimationFrame(() => setVisible(true)));
  }

  function closeModal() {
    setVisible(false);
    window.setTimeout(() => setActiveId(null), 300);
  }

  useEffect(() => {
    document.body.style.overflow = activeId ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") closeModal();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId]);

  const activeElder = ELDERS.find((e) => e.id === activeId) ?? null;

  return (
    <section id="the-elders" className="bg-forest py-24 md:py-36 px-6 md:px-10">
      <div className="max-w-6xl mx-auto">
        <FadeIn className="mb-16 max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-cream mb-5">
            Meet the Elders.
          </h2>
          <p className="text-cream/70 font-body text-base md:text-lg leading-relaxed">
            Each conversation is a living record — a portrait of a life fully
            lived, offered to the next generation.
          </p>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ELDERS.map((elder) => (
            <FadeIn key={elder.id}>
              <ElderCard elder={elder} onOpen={() => openModal(elder.id)} />
            </FadeIn>
          ))}
        </div>
      </div>

      {activeElder && (
        <ElderModal elder={activeElder} visible={visible} onClose={closeModal} />
      )}
    </section>
  );
}
