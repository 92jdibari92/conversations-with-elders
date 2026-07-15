"use client";

import { useState } from "react";

export default function VideoIntro() {
  const [playing, setPlaying] = useState(false);
  const videoId = "WVbt0ZWEoMw";

  return (
    <section className="border-t border-border py-28 md:py-40 px-8 md:px-16 lg:px-24 bg-[hsl(105,20%,5%)]">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-[#7c9c5b] text-[0.65rem] tracking-[0.35em] uppercase font-sans mb-5">
          An Invitation
        </p>
        <h2 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-foreground mb-10">
          Come Sit by the Fire
        </h2>
        <div className="relative w-full aspect-video rounded-md overflow-hidden shadow-2xl border border-border bg-black">
          {playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`}
              title="Conversations with Elders — Introduction"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 w-full h-full border-0"
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              aria-label="Play introduction video"
              className="group absolute inset-0 w-full h-full"
            >
              <img
                src={`https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`}
                alt="Introduction video thumbnail"
                onError={(e) => {
                  (e.currentTarget as HTMLImageElement).src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0b0f0a]/25 group-hover:bg-[#0b0f0a]/10 transition-colors duration-300" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#7c9c5b] group-hover:bg-[#93b571] flex items-center justify-center transition-colors duration-300 shadow-lg">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 md:w-7 md:h-7 fill-[#0e150e] ml-1">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </div>
              </div>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
