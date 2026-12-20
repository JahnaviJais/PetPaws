import Button from "../ui/Button";
import pawPattern from "../../assets/paw-pattern.png";
import boardingHero from "../../assets/boarding/boarding-hero.png";

export default function BoardingHero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative rounded-[2rem] bg-ochre pb-8 pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Paw pattern, clipped to the card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[25%] w-[110%] max-w-none lg:left-10 lg:top-[15%] lg:w-[65%]"
            />
          </div>

          {/* Text */}
          <div className="relative z-20 flex flex-col items-start px-6 pb-4 pt-4 sm:px-12 lg:w-[54%] lg:p-0 lg:pb-8 lg:pl-[3.4%] lg:pt-6">
            <span className="mb-4 rounded-full bg-cream px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-forest sm:px-3.5 sm:text-xs lg:mb-4 lg:text-xs">
              Pet Boarding &amp; Care
            </span>

            <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:mb-4 lg:max-w-[11.5em] lg:text-[clamp(2.5rem,4.1vw,5rem)]">
              A Home Away from Home for{" "}
              <span className="text-cream">Your Furry Friend.</span>
            </h1>

            <p className="mb-6 max-w-[680px] text-lg lg:mb-6 lg:max-w-[36em] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
              Going away doesn&rsquo;t mean your furry companion has to miss out
              on love, comfort, and care. Give your pet a safe and welcoming
              place to stay, with comfortable accommodation, fun activities,
              and thoughtful attention throughout their visit. Whether it&rsquo;s
              a short getaway or an extended stay, we&rsquo;re here to make
              every moment feel like home.
            </p>

            <Button href="#stay-options" size="sm">
              Explore accommodation
            </Button>
          </div>

          {/* Photo: stacked under the text on mobile, anchored bottom-right on desktop */}
          <div className="relative z-10 mx-6 mt-8 aspect-[1.17] overflow-hidden rounded-[2rem] sm:mx-12 lg:absolute lg:bottom-[0%] lg:right-[4%] lg:m-0 lg:h-[74%] lg:w-auto lg:rounded-[14%/16%]">
            <img
              src={boardingHero}
              alt="A golden retriever resting on a cozy pet bed in a bright boarding room"
              fetchPriority="high"
              className="size-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}