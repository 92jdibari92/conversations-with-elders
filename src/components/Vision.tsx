import FadeIn from "@/components/FadeIn";

function FlameIcon() {
  return (
    <svg
      viewBox="0 0 100 140"
      className="w-48 h-64 md:w-64 md:h-80 text-gold"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        d="M50 8C40 30 25 40 25 65C25 90 35 100 50 100C65 100 75 90 75 65C75 55 70 48 66 42C66 55 58 60 55 55C52 48 58 40 52 28C50 40 44 42 44 52C44 62 50 65 50 65"
        fill="rgba(139,105,20,0.12)"
      />
      <path d="M50 100C30 100 15 115 15 128" opacity="0.5" />
      <path d="M50 100C70 100 85 115 85 128" opacity="0.5" />
    </svg>
  );
}

export default function Vision() {
  return (
    <section id="the-vision" className="bg-forest-dark py-24 md:py-36 px-6 md:px-10">
      <FadeIn className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-[1.3fr_1fr] gap-16 items-center">
        <div>
          <h2 className="font-heading text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.05] text-cream mb-8">
            The Wisdom Fire
          </h2>
          <div className="flex flex-col gap-5 text-cream/75 font-body text-base md:text-lg leading-relaxed">
            <p>
              Some refer to this as the Wisdom Fire. Elders would keep this
              fire stoked, tended to, and lit in order to preserve the flame
              for the next generation. Conversations with Elders is dedicated
              to building a cross-generational bridge of collaboration and
              shared wisdom that travels in both directions.
            </p>
            <p>
              I am committed to finding Elders in the communities I immerse
              in — those I am guided to or feel heart resonance with. It is
              my goal to honor their stories, ask them provoking questions
              that glean from their experiences, and contemplate ways in
              which our communities and humanity might move into harmonious
              collaboration with each other and our beautiful Planet.
            </p>
            <p>
              This podcast is a form of activism. A great reminder of the
              importance of Elder inclusion and the collaboration of our
              tribe. We might reimagine, or remember, how communities of
              collaboration — living harmoniously with and as part of the
              land — were set up. Is there a way in which we can weave this
              intentionally into our communities moving forward? These are
              some of the areas this podcast explores.
            </p>
          </div>
        </div>

        <div className="flex justify-center">
          <FlameIcon />
        </div>
      </FadeIn>
    </section>
  );
}
