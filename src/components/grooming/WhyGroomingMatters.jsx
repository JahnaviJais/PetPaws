import groomingPets from "../../assets/grooming/grooming_pets.jpg";

const groomingBenefits = [
  {
    number: "01",
    title: "Healthy Skin & Coat",
    description:
      "Regular bathing and brushing help remove dirt, loose fur, and buildup while keeping your pet's coat clean, fresh, and well-maintained.",
  },
  {
    number: "02",
    title: "Prevents Tangles & Matting",
    description:
      "Consistent brushing helps prevent painful knots and tangled fur, keeping your pet's coat smooth, manageable, and comfortable.",
  },
  {
    number: "03",
    title: "Better Hygiene & Comfort",
    description:
      "Nail trimming, ear cleaning, and regular hygiene care help maintain cleanliness and prevent everyday discomfort.",
  },
  {
    number: "04",
    title: "Early Detection of Skin Issues",
    description:
      "Regular grooming gives an opportunity to notice unusual lumps, skin irritation, parasites, or other visible changes that may need veterinary attention.",
  },
];

export default function WhyGroomingMatters() {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left Column: Light Background + Intro + Full-Bleed Bottom Pets Image */}
      <div className="flex flex-col justify-between bg-[#F7F6F1]">
        <div className="px-5 pb-8 pt-12 sm:px-8 md:pt-14 lg:pb-10 lg:pl-[max(5vw,calc((100vw-1728px)/2+5vw))] lg:pr-12 lg:pt-[min(4.5vw,84px)] xl:pr-16">
          <p className="text-xs font-bold uppercase tracking-[0.12em] text-bark sm:text-sm lg:text-fluid-eyebrow">
            The Importance of Grooming
          </p>

          <h2 className="mt-3 max-w-[16em] text-balance text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-4 lg:text-fluid-h2">
            More Than Just a Pretty Look. It&rsquo;s About Their Well-Being.
          </h2>

          <p className="mt-5 max-w-[54ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:mt-6 lg:text-fluid-body">
            Regular grooming is an essential part of keeping your furry
            companions clean, comfortable, and healthy. Beyond making them look
            adorable, proper grooming helps maintain their skin and coat,
            prevent discomfort, and keep them feeling their best every day.
          </p>

          <div className="mt-7 border-t border-tan/50 pt-5 lg:mt-9 lg:pt-6">
            <p className="text-base font-extrabold text-forest sm:text-lg lg:text-fluid-lead">
              Good habits. Happier paws.
            </p>
          </div>
        </div>

        {/* Full-Bleed Bottom Dog & Cat Photo Band */}
        <div className="relative w-full overflow-hidden bg-[#F7F6F1]">
          <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-10 bg-gradient-to-b from-[#F7F6F1] to-transparent" />
          <img
            src={groomingPets}
            alt="A freshly groomed golden retriever puppy and silver tabby cat resting side by side"
            loading="lazy"
            referrerPolicy="no-referrer"
            className="block aspect-[16/9] w-full object-cover object-center"
          />
        </div>
      </div>

      {/* Right Column: Sand Surface with 4 Numbered Points */}
      <div className="flex items-center bg-sand px-5 py-10 sm:px-8 sm:py-12 lg:py-[min(4.5vw,84px)] lg:pl-12 lg:pr-[max(5vw,calc((100vw-1728px)/2+5vw))] xl:pl-16">
        <ol className="w-full divide-y divide-tan/70 border-y border-tan/70">
          {groomingBenefits.map((benefit) => (
            <li
              key={benefit.number}
              className="grid grid-cols-[40px_1fr] gap-4 py-6 sm:grid-cols-[52px_1fr] sm:py-7 lg:gap-5 lg:py-[min(2.2vw,38px)]"
            >
              <span className="pt-0.5 text-sm font-bold tracking-wider text-bark tabular-nums sm:text-base lg:text-fluid-eyebrow">
                {benefit.number}
              </span>
              <div>
                <h3 className="text-lg font-extrabold leading-snug text-forest sm:text-xl lg:text-fluid-card">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-small">
                  {benefit.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
