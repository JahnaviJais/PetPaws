import { useState } from "react";

const approaches = [
  {
    number: "01",
    title: "Understanding Their Needs",
    description:
      "We take time to understand your pet's health history and concerns.",
  },
  {
    number: "02",
    title: "Gentle Attention",
    description:
      "We aim to make every visit as comfortable as possible.",
  },
  {
    number: "03",
    title: "Personalized Recommendations",
    description:
      "Care recommendations are based on your pet's individual condition.",
  },
  {
    number: "04",
    title: "Ongoing Support",
    description:
      "We help pet parents understand follow-up care and health requirements.",
  },
];

export default function VeterinaryApproach({
  image,
  imageAlt = "Veterinarian providing gentle care to pets",
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeApproach = approaches[activeIndex];

  return (
    <section className="overflow-hidden bg-cream pt-8">

      {/* Section Heading */}
      <div className="bg-forest px-5 py-10 text-cream sm:px-8 sm:py-12 lg:px-[5%] lg:py-[3.5vw]">
        <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-5 md:grid-cols-2 md:items-center md:gap-10">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-sand lg:text-fluid-eyebrow">
              Care With Compassion
            </p>

            <h2 className="max-w-[650px] text-2xl font-extrabold leading-tight sm:text-3xl lg:text-fluid-h2">
              Because Every Pet Deserves{" "}
              <span className="text-cream">
                Individual Attention.
              </span>
            </h2>
          </div>

          <p className="max-w-[600px] text-sm leading-relaxed text-cream/85 sm:text-base lg:justify-self-end lg:text-fluid-small">
            We understand that every furry companion is different. That's why
            we believe veterinary care should be thoughtful, patient, and
            tailored to each pet's individual needs.
          </p>

        </div>
      </div>

      {/* Interactive Approach Tabs */}
      <div className="bg-ochre">
        <div className="mx-auto grid max-w-[1920px] grid-cols-2 md:grid-cols-4">

          {approaches.map((approach, index) => (
            <button
              key={approach.number}
              type="button"
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => setActiveIndex(index)}
              aria-pressed={activeIndex === index}
              className={`
                group flex min-h-[58px] cursor-pointer items-center justify-between gap-1
                border-b border-forest/20 px-2 py-2.5 text-left
                transition-colors duration-300
                min-[400px]:min-h-[64px] min-[400px]:px-3
                sm:min-h-[68px] sm:px-5 sm:py-3
                md:min-h-[64px] md:py-3
                lg:px-4 lg:py-4
                ${
                  activeIndex === index
                    ? "bg-cream text-ochre"
                    : "bg-ochre text-cream hover:bg-forest/10"
                }
              `}
            >
              <span className="flex min-w-0 items-center gap-2">
                <span className="h-5 w-px shrink-0 bg-current opacity-50" />

                <span className="text-[10px] font-bold leading-tight min-[400px]:text-[11px] sm:text-sm lg:text-fluid-small">
                  {approach.title}
                </span>
              </span>

              <span className="shrink-0 text-[10px] font-extrabold min-[400px]:text-[11px] sm:text-sm">
                {approach.number}.
              </span>
            </button>
          ))}

        </div>
      </div>

      {/* Full Width Image + Active Description */}
      <div className="relative w-full overflow-hidden">

        {image && (
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-[280px] w-full object-cover sm:h-[350px] md:h-[400px] lg:h-[min(38vw,650px)]"
          />
        )}
        
        {/* Animated Description Overlay */}
        <div
          key={activeIndex}
          className="approach-description absolute inset-x-0 bottom-0 overflow-hidden bg-forest/80 px-5 py-3 text-cream backdrop-blur-sm sm:px-8 sm:py-4 lg:px-[5%] lg:py-5"
        >
          <div className="mx-auto flex max-w-[1500px] flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6">

              <h3 className="hidden text-sm font-extrabold sm:block sm:text-base lg:text-fluid-title">
                {activeApproach.title}
              </h3>

              <p className="text-xs leading-relaxed text-cream/90 sm:max-w-[55%] sm:text-right sm:text-sm lg:text-fluid-small">
                {activeApproach.description}
              </p>

          </div>
        </div>

      </div>

    </section>
  );
}