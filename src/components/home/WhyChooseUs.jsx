import vetPets from "../../assets/home/why-choose-us.jpg";

const promises = [
  {
    title: "Compassionate Care",
    text: "We treat every pet with kindness, patience, and the love they deserve, just like our own family.",
  },
  {
    title: "Experienced Professionals",
    text: "Our dedicated team brings knowledge, expertise, and genuine passion to every pet care experience.",
  },
  {
    title: "Safe & Comfortable Environment",
    text: "We maintain a clean, welcoming, and pet-friendly environment where your furry companions feel right at home.",
  },
  {
    title: "Personalized Attention",
    text: "Every pet is unique. We tailor our care and services to meet their individual needs, comfort, and personality.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-sand px-4 py-12 sm:px-8 md:py-16 xl:px-24 xl:py-24">
      <div className="mx-auto grid max-w-[1728px] gap-12 lg:grid-cols-[4fr_5fr] lg:items-start lg:gap-x-10 xl:gap-x-[7%]">
        {/* Left: intro + photo */}
        <div>
          <p className="mb-4 text-base font-bold uppercase leading-[1.45] md:text-xl">
            Why choose us
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-[1.12] md:text-5xl xl:text-[56px]">
            Because Your Pets Deserve Nothing but the Best.
          </h2>
          <p className="mb-8 text-lg leading-[1.45] md:text-xl 2xl:text-2xl">
            We understand that pets are family. That&rsquo;s why we go the extra
            mile to provide compassionate care, expert attention, and a loving
            experience for every little paw.
          </p>
          <img
            src={vetPets}
            alt="A veterinarian gently holding a puppy and a kitten"
            loading="lazy"
            className="aspect-[719/493] w-full object-cover"
          />
        </div>

        {/* Right: numbered promises */}
        <ol>
          {promises.map(({ title, text }, i) => (
            <li
              key={title}
              className="flex gap-4 border-t border-tan pb-8 pt-6 last:pb-0 md:gap-0 md:pb-14 md:pt-7"
            >
              <span className="w-10 shrink-0 text-xl font-extrabold leading-[1.45] sm:w-16 md:w-20 md:text-2xl xl:w-[102px] 2xl:text-[32px]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-3 text-xl font-extrabold leading-[1.45] md:text-2xl 2xl:text-[32px]">
                  {title}
                </h3>
                <p className="text-base leading-[1.45] md:text-lg xl:text-xl 2xl:text-[25px]">
                  {text}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}