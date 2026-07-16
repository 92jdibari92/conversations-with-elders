import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import { ELDERS, type Elder } from "@/lib/elders";

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-6 h-6 fill-cream ml-0.5">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function ElderCard({ elder }: { elder: Elder }) {
  return (
    <div
      id={elder.id}
      className="group bg-forest-dark border border-moss/50 rounded-xl p-6 md:p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 hover:border-gold/60 hover:shadow-xl hover:shadow-black/30"
    >
      <div className="relative w-32 h-32 md:w-36 md:h-36 rounded-full overflow-hidden border-2 border-moss mb-5 shrink-0">
        <Image
          src={elder.photo}
          alt={elder.name}
          fill
          sizes="144px"
          className="object-cover"
        />
      </div>

      <h3 className="font-heading text-2xl md:text-3xl text-cream leading-tight mb-1">
        {elder.name}
      </h3>
      <p className="text-stone font-body text-xs tracking-[0.15em] uppercase mb-4">
        {elder.descriptor}
      </p>
      <p className="font-heading italic text-cream/85 text-base leading-relaxed mb-5 max-w-md">
        {elder.oneLine}
      </p>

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

      <div className="relative w-full aspect-video rounded-md overflow-hidden bg-black/60 border border-moss/40 flex flex-col items-center justify-center gap-2 mb-6">
        <div className="w-12 h-12 rounded-full bg-cream/10 flex items-center justify-center">
          <PlayIcon />
        </div>
        <p className="text-cream/50 font-body text-xs tracking-wide uppercase">
          Snippet coming soon
        </p>
      </div>

      <blockquote className="font-heading italic text-cream/70 text-base leading-relaxed mb-6 max-w-md">
        &ldquo;{elder.quote}&rdquo;
      </blockquote>

      <a
        href={elder.buttonHref}
        target={elder.external ? "_blank" : undefined}
        rel={elder.external ? "noopener noreferrer" : undefined}
        className="mt-auto bg-brown hover:bg-gold text-cream font-body text-sm font-medium tracking-wide uppercase px-6 py-3 rounded-sm transition-colors duration-300"
      >
        View Full Conversation
      </a>
    </div>
  );
}

export default function ElderGrid() {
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
              <ElderCard elder={elder} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
