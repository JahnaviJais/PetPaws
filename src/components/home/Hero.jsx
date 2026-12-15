import Button from "../ui/Button";
import heroPets from "../../assets/home/hero-pets.png";
import pawPattern from "../../assets/paw-pattern.png";

export default function Hero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative rounded-[2rem] bg-ochre pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Paw pattern, clipped to the card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[25%] w-[110%] max-w-none lg:left-10 lg:top-[15%] lg:w-[65%]"
            />
          </div>

          {/* Text */}
          <div className="relative z-20 flex flex-col items-start px-6 pb-4 sm:px-12 lg:w-[58%] lg:p-0 lg:pl-[3.4%]">
            <span className="mb-4 rounded-full bg-cream px-3 py-1 text-[8px] font-bold uppercase tracking-wide text-forest sm:px-3.5 sm:text-[10px] lg:mb-5 lg:text-[12px]">
              Pet Paws
            </span>

            <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:mb-5 lg:max-w-[12em] lg:text-[clamp(2.5rem,4.1vw,5rem)]">
              Little Paws. Big Love.
              <span className="block text-cream">Better Care.</span>
            </h1>

            <p className="mb-6 max-w-[680px] text-lg lg:mb-7 lg:max-w-[25em] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
              We bring together trusted veterinary care, professional grooming,
              and everyday pet essentials under one roof.
            </p>

            <Button to="/contact" size="sm">
              Get in touch
            </Button>
          </div>

          {/* Pets: stacked on mobile, anchored bottom-right on desktop */}
          <img
            src={heroPets}
            alt="A golden retriever, a tabby cat and a white mouse sitting together"
            fetchPriority="high"
            className="pointer-events-none relative z-10 mx-auto -mb-6 -mt-4 w-full max-w-[640px] lg:absolute lg:-bottom-[12%] lg:right-[1%] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[62%] lg:max-w-none"
          />
        </div>
      </div>
    </section>
  );
}
