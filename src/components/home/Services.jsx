import SectionIntro from "../ui/SectionIntro";
const services = [
  {
    title: "Veterinary Care",
    text: "Compassionate medical attention, routine health checkups, and expert treatment to keep your pets healthy at every stage of life.",
  },
  {
    title: "Pet Grooming",
    text: "Give your furry friend the care they deserve with professional bathing, haircuts, nail trimming, and refreshing spa treatments.",
  },
  {
    title: "Pet Boarding",
    text: "A safe, comfortable, and loving home away from home where your pets can relax, play, and feel cared for while you're away.",
  },
  {
    title: "Pet Training",
    text: "Build better habits and stronger bonds through positive reinforcement, personalized training, and expert guidance.",
  },
  {
    title: "Pet Essentials",
    text: "Discover carefully selected food, toys, accessories, and everyday essentials to keep your furry companions comfortable and happy.",
  },
  {
    title: "Pet Wellness",
    text: "Support your pet's overall well-being with preventive care, nutritional guidance, vaccination, and regular health monitoring.",
  },
];

export default function Services() {
  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-[1920px] px-4 pb-12 pt-6 sm:px-8 md:pb-16 md:pt-8 lg:px-[min(5vw,96px)] lg:pb-[min(5.2vw,100px)] lg:pt-[min(1.6vw,30px)]">
        <SectionIntro
          eyebrow="What we offer"
          title="Everything Your Pet Needs, All in One Place."
          text="From expert veterinary care to grooming and boarding, we provide everything your furry companions need to stay healthy, happy, and loved."
        />

        {/* Cards */}
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-[min(3.1vw,60px)] lg:grid-cols-3 lg:gap-x-[min(1.67vw,32px)] lg:gap-y-[min(3.1vw,60px)]">
          {services.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex flex-col gap-3 rounded-3xl bg-sand p-5 sm:p-6 lg:gap-[min(1.25vw,24px)] lg:p-[min(1.67vw,32px)]"
            >
              <span className="text-base font-bold leading-[1.4] lg:text-fluid-eyebrow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold leading-[1.4] lg:text-fluid-title">
                {title}
              </h3>
              <p className="text-base leading-[1.4] lg:text-fluid-lead">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}