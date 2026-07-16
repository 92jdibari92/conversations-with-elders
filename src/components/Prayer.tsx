import FadeIn from "@/components/FadeIn";

export default function Prayer() {
  return (
    <section className="bg-[#33512f] py-24 md:py-32 px-6">
      <FadeIn>
        <div className="max-w-[700px] mx-auto text-center">
          <p className="text-gold text-xs md:text-sm tracking-[0.35em] uppercase font-body mb-10">
            A Prayer for Our Listeners
          </p>
          <div className="font-heading italic text-lg md:text-xl text-cream leading-loose flex flex-col gap-6">
            <p>
              In Jesus name I pray that anyone guided to these spoken words be
              blessed with a newfound reverence for our Elders and their
              fellow neighbors.
            </p>
            <p>
              In Jesus name I pray that the fear that drives us into
              divisiveness, solitude, and confusion be cast out of our
              listeners now. That our listeners be blessed with open hearts
              filled with light, levity, clarity, and direction that comes
              with knowing the Heavenly Father.
            </p>
            <p>
              In Jesus name I pray that our listeners experience healing of
              their hearts and opening of their minds on what it means to
              come together harmoniously as community and humanity in right
              relation with God&rsquo;s divine creation of the planet that
              provides for us and that we share.
            </p>
            <p>
              I pray for the inspiration of ideas that lead to unity,
              collaboration, love and peace. Amen.
            </p>
          </div>
          <p className="mt-10 text-cream/70 font-body text-sm tracking-wide not-italic">
            — John Thomas di Bari, Host
          </p>
        </div>
      </FadeIn>
    </section>
  );
}
