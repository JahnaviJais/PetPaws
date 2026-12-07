import Button from "../ui/Button";
import heroPets from "../../assets/hero-pets.png";
import pawPattern from "../../assets/paw-pattern.png";

export default function Hero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative rounded-[2rem] bg-ochre pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:aspect-[1856/924] lg:min-h-[34rem] lg:items-center lg:pb-16 lg:pt-26 2xl:pb-20 2xl:pt-0">
          {/* Paw pattern, clipped to the card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
  src={pawPattern}
  alt=""
  className="absolute -left-[0%] top-[5%] w-[110%] max-w-none lg:-left-[0%] lg:top-[20%] lg:w-[64.1%]"
/>
          </div>

          {/* Text */}
          {/* Text */}
          <div className="relative z-20 flex flex-col items-start px-6 pb-10 sm:px-12 lg:w-[49.7%] lg:translate-y-4 lg:p-0 lg:pl-[3.4%]">
            <span className="mb-4 rounded-full bg-cream px-5 py-2 text-base font-bold lg:mb-5 lg:text-[clamp(0.875rem,1.04vw,1.25rem)]">
              Pet Paws
            </span>

            <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4.58vw,5.5rem)]">
              Little Paws. Big Love.{" "}
              <span className="text-cream">Better Care.</span>
            </h1>

            <p className="mb-6 max-w-[680px] text-lg lg:mb-8 lg:max-w-[79%] lg:text-[clamp(1rem,1.25vw,1.5rem)]">
              We bring together trusted veterinary care, professional grooming,
              and everyday pet essentials under one roof.
            </p>

            <Button to="/contact" size="sm">
              Get in touch
            </Button>
          </div>

          {/* Pets: stacked on mobile, positioned with Figma's exact percentages on desktop */}
          <img
            src={heroPets}
            alt="A golden retriever, a tabby cat and a white mouse sitting together"
            fetchpriority="high"
            className="pointer-events-none relative z-10 mx-auto -mb-6 mt-2 w-full max-w-[640px] lg:absolute lg:right-[0%] lg:-bottom-[16%] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[70%] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
