import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import pawPattern from "../../assets/paw-pattern.png";
import heroPets from "../../assets/shop/hero-pets.png";

const trustHighlights = [
  {
    number: "01",
    title: "Selected with Care",
    description: "Products chosen with your pet's needs in mind.",
    bgClass: "bg-[#F6E8D0]",
  },
  {
    number: "02",
    title: "For Every Little Paw",
    description: "Explore essentials for different pets and needs.",
    bgClass: "bg-[#E5EFEA]",
  },
  {
    number: "03",
    title: "Everyday Pet Happiness",
    description: "Little finds to make pet parenting easier.",
    bgClass: "bg-[#F6E6E2]",
  },
];

export default function ProductsHero() {
  return (
    <section className="overflow-x-clip bg-cream px-2 pb-8 pt-2 sm:px-4 lg:pb-[min(3vw,56px)] xl:pt-4">
      <div className="mx-auto">
        {/* Ochre Hero Card */}
        <div className="relative overflow-hidden rounded-[2rem] bg-ochre pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/800] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Paw pattern, clipped to hero */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[22%] w-[110%] max-w-none opacity-85 lg:left-8 lg:top-[14%] lg:w-[62%]"
            />
          </div>

          {/* Left Text */}
          <div className="relative z-20 flex flex-col items-start px-6 pb-4 sm:px-12 lg:w-[54%] lg:p-0 lg:pl-[3.8%]">
            {/* <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-forest/90 sm:text-sm lg:mb-4 lg:text-base">
              The Pet Paws Collection
            </p> */}
            <span className="mb-4 rounded-full bg-cream px-3 py-1 text-[8px] font-bold uppercase tracking-wide text-forest sm:px-3.5 sm:text-[10px] lg:mb-5 lg:text-[12px]">
              The Pet Paws Collection
            </span>

            <h1 className="mb-4 max-w-[12em] text-4xl font-extrabold leading-[1.06] text-forest sm:text-5xl md:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4vw,4.75rem)]">
              Everything Your Pet Needs,
              <span className=" text-cream"> All in One Place.</span>
            </h1>

            <p className="mb-6 max-w-[600px] text-sm leading-relaxed text-forest/90 sm:text-base lg:mb-8 lg:max-w-[38em] lg:text-[clamp(0.95rem,1.02vw,1.2rem)]">
              From everyday essentials to little treats that make tails wag,
              explore our collection of pet products chosen with your furry
              companion in mind. Discover useful, quality-focused products that
              support their comfort, happiness, grooming, playtime, and everyday
              well-being. Because the little things can make a big difference in
              their lives.
            </p>

            <div className="flex flex-wrap items-center gap-3 lg:gap-4">
              <Button href="#shop-by-category" size="sm">
                Explore Products
                <ArrowRight className="size-4 max-[370px]:size-3" />
              </Button>
              <Button href="#popular-picks" variant="light" size="sm">
                Browse Categories
                <ArrowRight className="size-4 max-[370px]:size-3" />
              </Button>
            </div>
          </div>

          {/* Right Pets Image sitting directly on ochre */}
          <img
            src={heroPets}
            alt="A happy golden retriever and tabby cat sitting together"
            fetchPriority="high"
            className="pointer-events-none relative z-10 mx-auto -mb-2 mt-4 w-[92%] max-w-[560px] object-contain object-bottom lg:absolute lg:bottom-0 lg:right-[2%] lg:mx-0 lg:mb-0 lg:mt-0 lg:w-[52%] lg:max-w-none"
          />
        </div>

        {/* 3 Pastel Trust Highlight Cards directly below the Hero */}
        <div className="mx-auto mt-5 max-w-[1728px] px-2 sm:mt-7 sm:px-4 lg:mt-[min(2.2vw,40px)] lg:px-[min(3.5vw,64px)]">
          <ul className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {trustHighlights.map((item) => (
              <li
                key={item.number}
                className={`flex flex-col gap-1.5 rounded-2xl px-6 py-5 sm:px-7 sm:py-6 ${item.bgClass}`}
              >
                <div className="flex items-center gap-2.5 text-base font-extrabold text-forest lg:text-fluid-card">
                  <span className="tabular-nums">{item.number}</span>
                  <span aria-hidden="true" className="font-normal text-forest/40">
                    |
                  </span>
                  <span>{item.title}</span>
                </div>
                <p className="text-sm leading-relaxed text-forest/80 lg:text-fluid-small">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
