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
    <section className="bg-sand px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5vw,96px)]">
      <div className="mx-auto grid max-w-[1728px] gap-12 lg:grid-cols-[719fr_888fr] lg:items-start lg:gap-x-[min(6.3vw,121px)]">
        {/* Left: intro + photo */}
        <div>
          <p className="mb-4 text-base font-bold uppercase leading-[1.45] lg:mb-[min(1.25vw,24px)] lg:text-fluid-eyebrow">
            Why choose us
          </p>
          <h2 className="mb-6 text-3xl font-extrabold leading-[1.12] md:text-5xl lg:mb-[min(1.9vw,36px)] lg:text-fluid-h1">
            Because Your Pets Deserve Nothing but the Best.
          </h2>
          <p className="mb-8 text-lg leading-[1.45] md:text-xl lg:mb-[min(1.9vw,36px)] lg:text-fluid-lead">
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
              className="flex gap-4 border-t border-tan pb-8 pt-6 last:pb-0! md:pb-14 md:pt-7 lg:gap-0 lg:pb-[min(3.44vw,66px)] lg:pt-[min(1.4vw,27px)]"
            >
              <span className="w-10 shrink-0 text-xl font-extrabold leading-[1.45] sm:w-16 md:w-20 md:text-2xl lg:w-[min(5.3vw,102px)] lg:text-fluid-title">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="mb-3 text-xl font-extrabold leading-[1.45] md:text-2xl lg:mb-[min(0.94vw,18px)] lg:text-fluid-title">
                  {title}
                </h3>
                <p className="text-base leading-[1.45] md:text-lg lg:text-fluid-desc">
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