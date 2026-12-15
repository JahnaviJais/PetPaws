import { Check } from "lucide-react";
import comfortBanner from "../../assets/boarding/comfort-banner.png";

const points = [
  "A clean and comfortable resting environment.",
  "Care according to your pet's agreed routine.",
  "Fresh drinking water.",
  "Regular attention throughout the stay.",
  "A welcoming environment for rest and relaxation.",
];

export default function ComfortBanner() {
  return (
    <section className="bg-cream px-5 pb-10 sm:px-8 md:px-12 lg:px-[5%] lg:pb-[4vw]">
      <div className="mx-auto max-w-[1800px]">
        <div className="relative overflow-hidden rounded-2xl bg-[#ececee] lg:flex lg:aspect-[3.4/1] lg:min-h-[17rem] lg:items-center lg:rounded-[min(1.25vw,24px)]">
          {/* Background photo: below the text on mobile, behind it on desktop */}
          <img
            src={comfortBanner}
            alt="A tabby cat and a cocker spaniel resting together"
            loading="lazy"
            className="order-2 aspect-[16/9] w-full object-cover object-right lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
          />

          <div className="relative z-10 p-6 sm:p-8 lg:w-[45%] lg:p-[min(2.6vw,50px)]">
            <h2 className="text-xl font-extrabold leading-[1.3] lg:text-[clamp(1.25rem,1.5vw,1.9rem)]">
              Comfort, Care &amp; Attention at Every Step.
            </h2>
            <p className="mt-3 text-base leading-[1.5] lg:mt-[min(0.8vw,16px)] lg:text-[clamp(0.9rem,1vw,1.25rem)]">
              No matter which package you choose, your pet&rsquo;s comfort and
              well-being should remain the priority.
            </p>

            <ul className="mt-4 flex flex-col gap-1.5 lg:mt-[min(1vw,20px)] lg:gap-[min(0.4vw,8px)]">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-base leading-[1.4] lg:text-[clamp(0.9rem,1vw,1.25rem)]"
                >
                  <Check className="mt-[0.2em] size-4 shrink-0 stroke-[2.5] lg:size-[1.1em]" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}