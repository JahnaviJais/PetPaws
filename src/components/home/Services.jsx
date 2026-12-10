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
      <div className="mx-auto max-w-[1920px] px-6 py-14 sm:px-10 lg:py-20 xl:px-24 xl:py-[92px]">
        {/* Heading */}
        <div className="flex max-w-[760px] flex-col gap-4">
          <p className="text-xs font-bold uppercase tracking-wide">
            What we offer
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl xl:text-5xl">
            Everything Your Pet Needs, All in One Place.
          </h2>
          <p className="text-base xl:text-lg">
            From expert veterinary care to grooming and boarding, we provide
            everything your furry companions need to stay healthy, happy, and
            loved.
          </p>
        </div>

        {/* Cards */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 xl:gap-8">
          {services.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex flex-col gap-4 rounded-3xl bg-sand p-6 xl:p-8"
            >
              <span className="text-xs font-bold">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-bold xl:text-2xl">{title}</h3>
              <p className="text-base">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}