import SectionIntro from "../ui/SectionIntro";
import StayCard from "../ui/StayCard";

// Stay images
import standardStay from "../../assets/boarding/stay-standard.png";
import premiumStay from "../../assets/boarding/stay-premium.png";
import privateSuite from "../../assets/boarding/stay-private.png";

const stays = [
  {
    number: "01",
    title: "Standard Stay",
    description:
      "A welcoming and comfortable space for pets who need a relaxing place to rest during their stay. Ideal for everyday boarding needs.",
    features: [
      "Comfortable resting area",
      "Clean and tidy surroundings",
      "Space for relaxation",
      "Daily care and attention",
    ],
    image: standardStay,
  },
  {
    number: "02",
    title: "Premium Stay",
    description:
      "Give your furry companion a little extra room and comfort. A spacious accommodation option for pets who enjoy having more space to relax.",
    features: [
      "Spacious resting area",
      "Comfortable bedding",
      "Dedicated relaxation space",
      "Additional comfort during their stay",
    ],
    image: premiumStay,
  },
  {
    number: "03",
    title: "Private Suite",
    description:
      "A more private accommodation option for pets who benefit from having their own dedicated space to settle down and unwind.",
    features: [
      "Individual accommodation",
      "Dedicated resting space",
      "Comfortable room environment",
      "Personalised stay arrangements",
    ],
    image: privateSuite,
  },
];

export default function StayOptions() {
  return (
    // scroll-mt keeps the heading clear of the floating navbar when the hero button scrolls here
    <section
      id="stay-options"
      className="scroll-mt-24 bg-cream px-5 pb-12 pt-6 sm:px-8 md:px-12 lg:scroll-mt-28 lg:px-[5%] lg:pb-[5vw] lg:pt-[2vw]"
    >
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Our stay options"
          title="Find the Perfect Stay for Your Little Companion."
          className="items-center gap-2 text-center lg:gap-3"
        />

        {/* Stay cards */}
        <div className="mx-auto mt-8 grid max-w-[600px] grid-cols-1 gap-10 lg:mt-[3vw] lg:max-w-none lg:grid-cols-3 lg:gap-[2.5vw]">
          {stays.map((stay) => (
            <StayCard key={stay.number} {...stay} />
          ))}
        </div>

        {/* Reassurance note */}
        <div className="mt-10 rounded-2xl bg-sand p-5 sm:p-6 lg:mt-[3.5vw] lg:rounded-[min(1.5vw,28px)] lg:px-[2.2%] lg:py-[min(1.6vw,30px)]">
          <h3 className="text-lg font-extrabold leading-[1.3] lg:text-fluid-card">
            A Comfortable Stay, Tailored to Their Needs.
          </h3>
          <p className="mt-2 max-w-[1200px] text-base leading-[1.5] lg:text-fluid-small">
            We understand that every pet has different preferences. Our goal is
            to help you find an accommodation option where your furry companion
            can feel relaxed, comfortable, and cared for.
          </p>
        </div>
      </div>
    </section>
  );
}