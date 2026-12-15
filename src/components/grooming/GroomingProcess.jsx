const processSteps = [
  {
    number: "01",
    title: "Meet & Understand",
    description:
      "Every grooming session begins with understanding your furry friend's needs. We discuss their coat type, grooming preferences, skin or coat concerns, and any special requirements to help plan the right session.",
  },
  {
    number: "02",
    title: "Prepare & Pamper",
    description:
      "We gently prepare your pet for grooming, making sure they feel as comfortable as possible. Depending on the selected service, this may include brushing, detangling, and preparing their coat for a refreshing bath.",
  },
  {
    number: "03",
    title: "Groom & Transform",
    description:
      "Our grooming team carefully carries out the selected services, from bathing and drying to haircutting, nail trimming, and coat styling. Every step is approached with patience and attention to your pet's comfort.",
  },
  {
    number: "04",
    title: "Final Touch & Goodbye",
    description:
      "Once grooming is complete, we give your pet a final check to make sure everything looks neat and tidy. Your freshly groomed companion is then ready to head home looking adorable and feeling refreshed.",
  },
];

export default function GroomingProcess() {
  return (
    <section className="bg-forest px-4 py-14 text-cream sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5vw,96px)]">
      <div className="mx-auto max-w-[1728px]">
        {/* Header */}
        <div className="max-w-[920px]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ochre sm:text-sm lg:text-fluid-eyebrow">
            The Grooming Journey
          </p>

          <h2 className="mt-3 text-3xl font-extrabold leading-[1.12] text-cream sm:text-4xl lg:mt-4 lg:text-fluid-h2">
            From First Brush to Fresh &amp; Fluffy.
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-cream/80 sm:text-base lg:mt-4 lg:text-fluid-lead">
            A great grooming experience starts with understanding your pet and
            ends with a happy, refreshed companion.
          </p>
        </div>

        {/* 4-Column Step Row with Top Horizontal Divider */}
        <ol className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-[min(3.8vw,68px)] lg:grid-cols-4 lg:gap-8">
          {processSteps.map((step) => (
            <li key={step.number} className="flex flex-col">
              <span className="text-2xl font-extrabold leading-none text-ochre tabular-nums lg:text-fluid-title">
                {step.number}
              </span>

              <div className="my-4 h-px w-full bg-cream/20 lg:my-5" />

              <h3 className="text-lg font-extrabold leading-snug text-cream lg:text-fluid-card">
                {step.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-cream/75 sm:text-base lg:text-fluid-small">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
