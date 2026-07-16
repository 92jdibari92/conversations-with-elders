import FadeIn from "@/components/FadeIn";

const PATREON_URL = "https://www.patreon.com/ConversationsWithElders";

export default function Support() {
  return (
    <section id="support" className="bg-forest-dark py-24 md:py-36 px-6 md:px-10">
      <FadeIn className="max-w-2xl mx-auto text-center">
        <h2 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-cream mb-5">
          Tend the Fire
        </h2>
        <p className="text-cream/70 font-body text-base md:text-lg leading-relaxed mb-12">
          Conversations with Elders is an act of cultural preservation. Every
          conversation we record is a flame saved from being lost. Your
          support makes it possible to find, honor, and amplify these
          voices.
        </p>

        <div className="bg-forest border border-moss/50 rounded-xl p-10 flex flex-col items-center gap-5">
          <div className="w-14 h-14 rounded-full bg-brown flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-7 h-7 fill-cream">
              <circle cx="15" cy="9.5" r="6.5" />
              <rect x="3" y="3" width="3" height="18" />
            </svg>
          </div>
          <p className="font-heading text-2xl text-cream">Support on Patreon</p>
          <a
            href={PATREON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-gold hover:bg-gold/85 text-cream font-body font-medium text-sm tracking-wide uppercase px-8 py-4 rounded-sm transition-colors duration-300"
          >
            Become a Patron
          </a>
        </div>

        <p className="text-stone font-body text-sm leading-relaxed mt-8">
          All support goes directly toward production, travel, and keeping
          these conversations alive.
        </p>
      </FadeIn>
    </section>
  );
}
