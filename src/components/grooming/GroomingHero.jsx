import Button from "../ui/Button";
import missionDog from "../../assets/grooming/mission-dog.png";
import pawPattern from "../../assets/paw-pattern.png";

export default function GroomingHero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative rounded-[2rem] bg-ochre pb-10 pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Paw pattern clipped to hero card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[20%] w-[110%] max-w-none lg:left-8 lg:top-[14%] lg:w-[65%]"
            />
          </div>

          {/* Left Copy */}
          <div className="relative z-20 flex flex-col items-start px-6 sm:px-12 lg:w-[56%] lg:p-0 lg:pl-[3.6%]">
            <span className="mb-4 rounded-full bg-cream px-4 py-1.5 text-xs font-bold uppercase text-forest sm:text-sm lg:mb-5 lg:text-base">
              Professional Pet Grooming
            </span>

            <h1 className="mb-4 max-w-[13em] text-balance text-4xl font-extrabold leading-[1.08] text-forest sm:text-5xl md:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4.1vw,5rem)]">
              Professional Grooming for{" "}
              <span className="text-cream">Happier, Healthier Paws.</span>
            </h1>

            <p className="mb-6 max-w-[660px] text-base leading-relaxed text-forest/90 sm:text-lg lg:mb-8 lg:max-w-[36em] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
              Every pet deserves to look good and feel their best. From
              refreshing baths and stylish haircuts to nail trimming and gentle
              brushing, we provide thoughtful grooming care to keep your furry
              companions clean, comfortable, and looking their cutest.
            </p>

            <Button to="/contact" size="sm">
              Visit Our Store
            </Button>
          </div>

          {/* Right Arch + Dog Image matching site hero style */}
          <div className="relative z-10 mx-auto mt-10 flex aspect-[4/3.6] w-[82%] max-w-[380px] items-end justify-center lg:absolute lg:bottom-[5%] lg:right-[4.5%] lg:m-0 lg:h-[78%] lg:w-[36%] lg:max-w-none">
            <div className="absolute inset-x-[4%] bottom-0 top-[6%] rounded-t-full rounded-b-[1.5rem] bg-cream" />
            <img
              src={missionDog}
              alt="A happy, freshly groomed dog smiling"
              fetchPriority="high"
              className="pointer-events-none relative z-10 w-[94%] max-w-none object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
