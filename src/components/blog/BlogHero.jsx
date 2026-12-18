import { ArrowRight, BookOpen, Heart, PawPrint } from "lucide-react";
import Button from "../ui/Button";
import pawPattern from "../../assets/paw-pattern.png";
import visionCat from "../../assets/blog/blog_cat.png";

const journalHighlights = [
  {
    icon: PawPrint,
    label: "Care Tips for Every Paw",
    filled: true,
  },
  {
    icon: BookOpen,
    label: "Helpful & Easy-to-Read Guides",
    filled: false,
  },
  {
    icon: Heart,
    label: "Made for Loving Pet Parents",
    filled: false,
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
          <div className="relative z-20 flex flex-col items-start px-6 pb-4 sm:px-12 lg:w-[56%] lg:p-0 lg:pl-[3.6%]">
            <span className="mb-4 rounded-full bg-cream px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-forest sm:px-3.5 sm:text-xs lg:mb-5 lg:text-sm">
              The Pet Paws Journal
            </span>

            <h1 className="mb-4 max-w-[13em] text-balance text-4xl font-extrabold leading-[1.08] text-forest sm:text-5xl md:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4.1vw,5rem)]">
              A Little Knowledge for a Lifetime of{" "}
              <span className="text-cream">Happy Paws.</span>
            </h1>

            <p className="mb-6 max-w-[660px] text-base leading-relaxed text-forest/90 sm:text-lg lg:mb-8 lg:max-w-[36em] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
              Every pet has a story, and every pet parent has something new to
              learn. Explore our collection of helpful articles, expert advice,
              and practical tips on pet health, nutrition, grooming, training,
              and everyday care. Because understanding your furry companion
              better is the first step towards giving them a happier, healthier
              life.
            </p>

            {/* Dual CTAs matching design */}
            <div className="flex flex-wrap items-center gap-3 lg:gap-4">
              <Button href="#explore-articles" variant="light" size="sm">
                Explore Articles
                <ArrowRight className="size-4 md:size-5" />
              </Button>
              <Button href="#quick-pet-tips" variant="dark" size="sm">
                Discover Pet Care Tips
              </Button>
            </div>

            {/* 3 Inline Trust Highlights */}
            <ul className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:items-center sm:gap-0 lg:mt-10">
              {journalHighlights.map(({ icon: Icon, label, filled }, idx) => (
                <li
                  key={label}
                  className={`flex items-center gap-2.5 sm:pr-5 lg:pr-6 ${
                    idx > 0
                      ? "sm:border-l sm:border-cream/40 sm:pl-5 lg:pl-6"
                      : ""
                  }`}
                >
                  <span
                    className={`flex size-9 shrink-0 items-center justify-center rounded-full ${
                      filled
                        ? "bg-cream text-forest"
                        : "border border-forest/35 text-forest"
                    }`}
                  >
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span className="max-w-[15ch] text-xs font-bold leading-snug text-forest sm:text-sm">
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Cream Circle + Cat Image */}
          <div className="relative z-10 mx-auto mt-6 flex aspect-[1.25/1] w-[92%] max-w-[460px] items-end justify-center lg:absolute lg:bottom-0 lg:right-[2.5%] lg:m-0 lg:h-[78%] lg:w-[44%] lg:max-w-none">
            {/* Soft Cream Circle */}
            <div className="absolute right-[6%] top-[4%] aspect-square h-[88%] rounded-full bg-linen" />
            <img
              src={visionCat}
              alt="A curious fluffy tabby cat resting and looking up"
              fetchPriority="high"
              className="pointer-events-none relative z-10 h-auto w-[92%] max-w-none -translate-x-[3%] object-contain object-bottom lg:h-[82%] lg:w-auto lg:max-w-full lg:-translate-x-[6%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
