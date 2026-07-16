import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-forest-dark overflow-hidden px-6">
      <Image
        src="/hero.jpeg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-forest-dark/35" aria-hidden="true" />
      <div className="absolute inset-0 texture-grain" aria-hidden="true" />

      <div
        className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center"
        style={{ textShadow: "0 2px 16px rgba(0,0,0,0.55)" }}
      >
        <p
          className="text-gold text-xs md:text-sm tracking-[0.35em] uppercase font-body mb-6"
          style={{
            textShadow:
              "0 1px 3px rgba(0,0,0,0.9), 0 0 10px rgba(0,0,0,0.85)",
          }}
        >
          A Podcast &amp; Living Archive
        </p>
        <h1 className="font-heading text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.05] text-cream mb-8">
          Conversations
          <br />
          with Elders.
        </h1>
        <p className="font-heading italic text-lg md:text-2xl text-cream/85 leading-relaxed max-w-2xl mb-12">
          Tending the Wisdom Fire — a cross-generational bridge of shared
          stories, ancient knowing, and the voices our communities cannot
          afford to lose.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="#the-elders"
            className="bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide uppercase px-8 py-4 rounded-sm transition-colors duration-300"
          >
            Meet the Elders
          </a>
          <a
            href="#the-vision"
            className="border border-cream/40 hover:border-cream/70 text-cream font-body text-sm tracking-wide uppercase px-8 py-4 rounded-sm transition-colors duration-300"
          >
            Our Vision
          </a>
        </div>
      </div>
    </section>
  );
}
