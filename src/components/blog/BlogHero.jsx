import { ArrowRight, BookOpen, Heart, PawPrint } from "lucide-react";
import Button from "../ui/Button";
import pawPattern from "../../assets/paw-pattern.png";
import visionCat from "../../assets/blog/blog_cat.png";

const journalHighlights = [
  {
    icon: PawPrint,
    label: "Care Tips for Every Paw",
    circleClass: "bg-sand text-forest",
    iconClass: "size-4 fill-forest",
  },
  {
    icon: BookOpen,
    label: "Helpful & Easy-to-Read Guides",
    circleClass: "bg-sand text-forest",
    iconClass: "size-4",
  },
  {
    icon: Heart,
    label: "Made for Loving Pet Parents",
    circleClass: "bg-sand text-forest",
    iconClass: "size-4",
  },
];

export default function BlogHero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-ochre pb-0 pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Subtle paw pattern clipped to hero card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[20%] w-[110%] max-w-none opacity-85 lg:left-8 lg:top-[14%] lg:w-[62%]"
            />
          </div>

          {/* Left Copy */}
          <div className="relative z-20 flex flex-col items-start px-6 pb-4 pt-4 sm:px-12 lg:w-[53%] lg:p-0 lg:pb-8 lg:pl-[3.8%] lg:pr-6 lg:pt-6 xl:w-[54%] xl:pr-0">
            <span className="mb-4 rounded-full bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-forest sm:px-3.5 sm:text-xs lg:mb-4 lg:text-xs">
              The Pet Paws Journal
            </span>

            <h1 className="mb-4 max-w-[13em] text-balance text-4xl font-extrabold leading-[1.08] text-forest sm:text-5xl md:text-6xl lg:mb-4 lg:text-[clamp(2.5rem,3.9vw,4.75rem)]">
              A Little Knowledge for a Lifetime of{" "}
              <span className="text-cream">Happy Paws.</span>
            </h1>

            <p className="mb-6 max-w-[600px] text-base leading-relaxed text-forest/90 sm:text-lg lg:mb-6 lg:max-w-[34em] lg:text-[clamp(0.95rem,1.02vw,1.2rem)]">
              Every pet has a story, and every pet parent has something new to
              learn. Explore our collection of helpful articles, expert advice,
              and practical tips on pet health, nutrition, grooming, training,
              and everyday care. Because understanding your furry companion
              better is the first step towards giving them a happier, healthier
              life.
            </p>

            {/* Dual CTAs matching Services hero button sizing */}
            <div className="flex flex-wrap items-center gap-3 lg:gap-4">
              <Button href="#explore-articles" variant="light" size="sm">
                Explore Articles
                <ArrowRight className="size-4 max-[370px]:size-3" />
              </Button>
              <Button href="#quick-pet-tips" variant="dark" size="sm">
                Discover Pet Care Tips
              </Button>
            </div>

            {/* 3 Inline Trust Highlights (desktop: inside left column) */}
            <ul className="mt-6 hidden items-center lg:flex">
              {journalHighlights.map(
                ({ icon: Icon, label, circleClass, iconClass }, idx) => (
                  <li
                    key={label}
                    className={`flex items-center gap-2 pr-3 xl:gap-2.5 xl:pr-5 ${
                      idx > 0
                        ? "border-l border-cream/45 pl-3 xl:pl-5"
                        : ""
                    }`}
                  >
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full xl:size-10 ${circleClass}`}
                    >
                      <Icon className={iconClass} aria-hidden="true" />
                    </span>
                    <span className="max-w-[13ch] text-xs font-bold leading-snug text-forest xl:max-w-[14ch] xl:text-sm">
                      {label}
                    </span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Right Cream Circle + Cat Image */}
          <div className="relative z-10 mx-auto mt-6 flex aspect-[1.25/1] w-[92%] max-w-[460px] items-end justify-center lg:absolute lg:bottom-[12%] lg:right-[1%] lg:m-0 lg:aspect-auto lg:h-[78%] lg:w-[42%] lg:max-w-[820px] xl:bottom-0 xl:right-[2%] xl:w-[44%]">
            {/* Soft Cream Circle framed cleanly behind the cat */}
            <div className="absolute right-[4%] top-[6%] aspect-square h-[86%] rounded-full bg-linen lg:bottom-[5%] lg:right-[4%] lg:top-auto lg:h-auto lg:w-[82%] xl:bottom-auto xl:right-[3%] xl:top-[2%] xl:h-[88%] xl:w-auto" />
            <img
              src={visionCat}
              alt="A curious fluffy tabby cat resting and looking up"
              fetchPriority="high"
              className="pointer-events-none relative z-10 h-auto w-[92%] max-w-none -translate-x-[3%] object-contain object-bottom lg:h-auto lg:w-[96%] lg:max-w-full lg:-translate-x-[2%] xl:h-[84%] xl:w-auto xl:-translate-x-[6%]"
            />
          </div>

          {/* 3 Trust Highlights (mobile/tablet: single horizontal row below the cat) */}
          <ul className="relative z-20 grid grid-cols-3 border-t border-cream/35 px-3 pb-6 pt-5 sm:px-8 sm:pb-7 lg:hidden">
            {journalHighlights.map(
              ({ icon: Icon, label, circleClass, iconClass }, idx) => (
                <li
                  key={label}
                  className={`flex flex-col items-center gap-1.5 px-2 text-center sm:flex-row sm:justify-center sm:gap-2.5 sm:px-3 sm:text-left ${
                    idx > 0 ? "border-l border-cream/45" : ""
                  }`}
                >
                  <span
                    className={`flex size-8 shrink-0 items-center justify-center rounded-full sm:size-9 ${circleClass}`}
                  >
                    <Icon className={iconClass} aria-hidden="true" />
                  </span>
                  <span className="max-w-[14ch] text-[10px] font-bold leading-tight text-forest sm:text-xs sm:leading-snug">
                    {label}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
