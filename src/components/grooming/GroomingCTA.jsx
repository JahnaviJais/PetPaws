import Button from "../ui/Button";

export default function GroomingCTA() {
  return (
    <section className="bg-ochre px-4 py-10 sm:px-8 md:py-12 lg:px-[min(5vw,96px)] lg:py-[min(3.2vw,58px)]">
      <div className="mx-auto flex max-w-[1728px] flex-col items-start justify-between gap-6 lg:flex-row lg:items-center lg:gap-10">
        <div>
          <h2 className="text-2xl font-extrabold leading-[1.15] text-forest sm:text-3xl lg:text-fluid-title">
            Give Your Pet the Grooming Care{" "}
            <span className="text-cream">They Deserve.</span>
          </h2>
          <p className="mt-2 max-w-[64ch] text-sm leading-relaxed text-forest/90 sm:text-base lg:text-fluid-small">
            Whether it&rsquo;s a refreshing bath or a complete grooming session,
            we&rsquo;re here to make every visit a comfortable and happy
            experience.
          </p>
        </div>

        <Button to="/contact" size="sm" className="shrink-0">
          Contact Us
        </Button>
      </div>
    </section>
  );
}
