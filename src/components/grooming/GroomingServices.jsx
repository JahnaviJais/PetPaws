import SectionIntro from "../ui/SectionIntro";

const groomingServices = [
  {
    number: "01",
    title: "Bath & Blow Dry",
    description:
      "Give your pet a refreshing clean with a gentle bath and a comfortable blow-dry. We help remove dirt, odours, and loose fur while leaving their coat fresh and soft.",
    highlights: ["Gentle Shampoo", "Coat Cleaning", "Blow Dry"],
    featured: false,
  },
  {
    number: "02",
    title: "Haircut & Styling",
    description:
      "Keep your furry friend looking neat and adorable with a haircut suited to their breed, coat type, and comfort. From simple trims to stylish makeovers, we give every coat thoughtful attention.",
    highlights: ["Hair Trimming", "Coat Styling", "Breed-Inspired Cuts"],
    featured: true,
  },
  {
    number: "03",
    title: "Nail Trimming",
    description:
      "Regular nail care helps your pet stay comfortable while walking, running, and playing. Our gentle trimming service helps keep nails at a manageable length.",
    highlights: ["Nail Clipping", "Nail Length Check", "Gentle Handling"],
    featured: false,
  },
  {
    number: "04",
    title: "Ear Cleaning",
    description:
      "Keep your pet's ears clean with careful grooming attention. We gently clean the visible outer ear area to help maintain hygiene and spot any concerns that may need veterinary attention.",
    highlights: ["Outer Ear Cleaning", "Hygiene Care", "Gentle Attention"],
    featured: false,
  },
  {
    number: "05",
    title: "Brushing & De-shedding",
    description:
      "Give your pet's coat the attention it deserves. Regular brushing helps remove loose fur, reduce tangles, and keep their coat looking smooth, fresh, and well-maintained.",
    highlights: ["Coat Brushing", "Tangle Removal", "Loose Fur Removal"],
    featured: false,
  },
  {
    number: "06",
    title: "Paw & Hygiene Care",
    description:
      "Little details make a big difference. Our paw and hygiene grooming focuses on keeping your pet's paws tidy and their coat neat around commonly sensitive areas.",
    highlights: ["Paw Trimming", "Paw Cleaning", "Hygiene Trimming"],
    featured: false,
  },
];

export default function GroomingServices() {
  return (
    <section className="bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(4.5vw,84px)]">
      <div className="mx-auto max-w-[1728px]">
        <SectionIntro
          eyebrow="Our Grooming Services"
          eyebrowClassName="text-bark"
          title="Complete Grooming Care for Every Little Paw."
          text="Every pet deserves to look good, feel comfortable, and stay healthy. From refreshing baths to stylish haircuts, we offer a range of gentle grooming services designed to keep your furry companions clean, comfortable, and looking their best."
        />

        {/* 3x2 Service Cards Grid matching Figma */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-[min(3.6vw,64px)] lg:grid-cols-3 lg:gap-7">
          {groomingServices.map((service) => (
            <article
              key={service.number}
              className={`flex flex-col justify-between rounded-[1.5rem] p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-7 lg:p-8 ${
                service.featured
                  ? "bg-sand"
                  : "border border-line/60 bg-[#FFFDF8]"
              }`}
            >
              <div>
                <span className="text-sm font-bold tracking-wider text-bark tabular-nums lg:text-base">
                  {service.number}
                </span>

                <h3 className="mt-2.5 text-xl font-extrabold leading-snug text-forest lg:text-fluid-card">
                  {service.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-small">
                  {service.description}
                </p>
              </div>

              <div
                className={`mt-6 border-t pt-4 ${
                  service.featured ? "border-tan/70" : "border-line/70"
                }`}
              >
                <p className="text-xs font-bold leading-relaxed text-bark sm:text-sm">
                  {service.highlights.map((highlight, idx) => (
                    <span key={highlight}>
                      {idx > 0 && (
                        <span aria-hidden="true" className="mx-1.5">
                          &middot;
                        </span>
                      )}
                      {highlight}
                    </span>
                  ))}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
