export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-end px-8 md:px-16 pb-12 md:pb-16 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="/hero.jpeg"
          alt="Sunlit tree at golden hour"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f0a]/12 via-[#0b0f0a]/22 to-[#0b0f0a]/55" />
      </div>
      <div
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
        style={{
          textShadow:
            "0 2px 20px rgba(0,0,0,0.95), 0 1px 3px rgba(0,0,0,1), 0 0 10px rgba(0,0,0,0.9)",
        }}
      >
        <h1 className="font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] text-foreground mb-6">
          Conversations
          <br />
          with Elders
        </h1>
        <p className="font-display italic text-xl md:text-2xl text-foreground leading-snug mb-8 max-w-xl">
          A cross-generational bridge of collaboration and shared wisdom that travels in
          both directions.
        </p>
        <p className="text-foreground/90 font-sans text-base leading-relaxed max-w-xl mb-8">
          Some refer to this as the Wisdom Fire. Elders keep it stoked, tended, and lit —
          so the next generation can carry the flame forward.
        </p>
        <a
          href="#elders"
          style={{ textShadow: "none" }}
          className="bg-[#7c9c5b] hover:bg-[#93b571] text-[#0e150e] font-sans font-semibold text-sm tracking-[0.15em] uppercase px-8 py-4 transition-colors duration-300"
        >
          Meet the Elders
        </a>
      </div>
    </section>
  );
}
