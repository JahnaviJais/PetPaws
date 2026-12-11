
import JourneyCard from "../ui/JourneyCard";

const journeyMilestones = [
  {
    number: "01",
    title: "The Beginning",
    description:
      "A love for animals inspired the idea of creating a place dedicated to compassionate pet care.",
    color: "bg-[#DCE2B5]",
  },
  {
    number: "02",
    title: "Building Our Foundation",
    description:
      "We brought together our services, approach, and commitment to creating a welcoming experience for pets and their families.",
    color: "bg-[#F4CC7D]",
  },
  {
    number: "03",
    title: "Growing Together",
    description:
      "Every pet we care for and every family we meet helps us learn, improve, and grow.",
    color: "bg-[#F0B58F]",
  },
  {
    number: "04",
    title: "Looking Ahead",
    description:
      "We continue working towards making trusted, thoughtful pet care available to more furry companions.",
    color: "bg-[#EBD7A9]",
  },
];

export default function Journey() {
  return (
    <section className="bg-sand px-5 py-12 sm:px-8 md:px-12 lg:px-[5%] lg:py-12">
      <div className="mx-auto max-w-[1800px]">

        {/* Section Introduction */}
        <div className="mb-6 flex flex-col gap-2 sm:mb-8 lg:mb-[1.5vw]">
          <p className="text-sm font-bold leading-[1.4] lg:text-fluid-eyebrow">
            Our Journey So Far
          </p>

          <h2 className="text-3xl font-extrabold leading-[1.4] md:text-4xl lg:text-fluid-h2">
            Growing with Every Happy Paw.
          </h2>
        </div>

        {/* Journey Milestones */}
        <div className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:auto-rows-fr lg:gap-[1.2vw]">
          {journeyMilestones.map((milestone) => (
            <JourneyCard
              key={milestone.number}
              {...milestone}
            />
          ))}
        </div>

      </div>
    </section>
  );
}