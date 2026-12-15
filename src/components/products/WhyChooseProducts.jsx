import aboutCat from "../../assets/shop/shop_cat.png";

const whyChooseProductsPoints = [
  {
    number: "01",
    title: "Thoughtful Product Selection",
    description:
      "Explore a considered collection of pet essentials across different everyday needs, from nutrition and grooming to comfort and playtime.",
    cardBg: "bg-[#DCE2B5]",
  },
  {
    number: "02",
    title: "Something for Every Little Paw",
    description:
      "Discover products for dogs and cats at different stages of life, with options to suit their individual needs and preferences.",
    cardBg: "bg-[#F4CC7D]",
  },
  {
    number: "03",
    title: "Everyday Care Made Easier",
    description:
      "Find useful essentials that fit naturally into your pet's daily routine, helping make feeding, grooming, walking, and resting more convenient.",
    cardBg: "bg-[#F0B58F]",
  },
  {
    number: "04",
    title: "Comfort, Happiness & Well-Being",
    description:
      "From cosy resting spaces to engaging toys and everyday care accessories, discover products that contribute to a happier pet lifestyle.",
    cardBg: "bg-[#EBD7A9]",
  },
];

export default function WhyChooseProducts() {
  return (
    <section className="relative overflow-x-clip bg-cream px-4 py-14 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5vw,96px)]">
      <div className="relative z-10 mx-auto max-w-[1728px]">
        {/* Section Header + Right-Edge Peeking Cat */}
        <div className="relative pb-9 lg:pb-[min(3vw,52px)]">
          <div className="lg:pr-[clamp(100px,10vw,360px)]">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.12em] text-bark sm:text-sm lg:text-fluid-eyebrow">
              The Pet Paws Difference
            </p>

            <h2 className="text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:text-fluid-h2">
              <span className="block">More Than Products.</span>
              <span className="block">Essentials Chosen with Love.</span>
            </h2>

            <p className="mt-4 text-base font-extrabold leading-snug text-forest sm:text-lg lg:mt-5 lg:text-fluid-card">
              Because Your Pet Deserves Thoughtful Choices.
            </p>

            <p className="mt-3 text-sm leading-relaxed text-forest/80 sm:text-base lg:mt-4 lg:text-fluid-body">
              Choosing the right products is an important part of caring for
              your furry companion. At Pet Paws, we bring together a range of
              everyday essentials designed to support their comfort, happiness,
              grooming, playtime, and well-being. We believe that even the
              little things can make a big difference, which is why we want to
              make discovering the right essentials a simpler and more enjoyable
              experience.
            </p>
          </div>

          {/* Peeking cat anchored flush above card 04 on large screens */}
          <img
            src={aboutCat}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none hidden select-none lg:absolute lg:bottom-0 lg:-right-[min(5vw,96px)] lg:block lg:w-[clamp(250px,22vw,390px)] lg:translate-x-[0%] lg:object-contain lg:object-bottom"
          />
        </div>

        {/* 4 Pastel Numbered Cards Row matching Figma & Brand Palette */}
        <div className="relative z-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {whyChooseProductsPoints.map((point) => (
            <article
              key={point.number}
              className={`flex flex-col rounded-[1.5rem] p-6 sm:p-7 lg:p-[min(2vw,36px)] ${point.cardBg}`}
            >
              <span className="text-2xl font-extrabold leading-none text-forest tabular-nums lg:text-fluid-title">
                {point.number}
              </span>
              <h3 className="mt-4 text-lg font-extrabold leading-snug text-forest lg:mt-5 lg:text-fluid-card">
                {point.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-forest/80 lg:text-fluid-small">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
