import SectionIntro from "../ui/SectionIntro";
import PackageCard from "../ui/PackageCard";

const packages = [
  {
    number: "01",
    tag: "Essential",
    title: "Essential Stay",
    subtitle: "A Comfortable Stay",
    description:
      "For pets who need a cozy place to stay while their parents are away.",
    includesLabel: "Package includes",
    features: [
      "Comfortable accommodation",
      "Daily meals as per agreed routine",
      "Regular cleaning and hygiene",
      "Basic daily care and attention",
      "Rest and relaxation time",
    ],
  },
  {
    number: "02",
    tag: "Enhanced care",
    title: "Comfort Stay",
    subtitle: "A Little Extra Love",
    description:
      "For pets who would enjoy additional playtime and attention during their stay.",
    includesLabel: "Everything in Essential Stay, plus:",
    features: [
      "Additional playtime",
      "More interactive activities",
      "Extra attention and engagement",
      "Regular updates for pet parents",
    ],
    featured: true,
  },
  {
    number: "03",
    tag: "Extra comfort",
    title: "Premium Stay",
    subtitle: "A Special Stay Experience",
    description:
      "For pet parents looking for a more personalised boarding experience.",
    includesLabel: "Everything in Comfort Stay, plus:",
    features: [
      "Premium accommodation option",
      "Individualised activity arrangements",
      "Additional personalised attention",
      "More frequent progress updates",
    ],
  },
];

export default function StayPackages() {
  return (
    <section
      id="packages"
      className="scroll-mt-24 bg-cream px-5 pb-12 pt-4 sm:px-8 md:px-12 lg:scroll-mt-28 lg:px-[5%] lg:pb-[5vw] lg:pt-[1vw]"
    >
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Find your pet's perfect package"
          title="The Right Comfort for Every Kind of Stay."
          text="Every pet has different needs, and every stay is a little different. Explore our boarding packages to find the right combination of comfort, care, and activities for your furry companion. Choose a package that fits your pet's routine and enjoy greater peace of mind while you're away."
          className="max-w-[1200px] gap-2 lg:gap-3"
        />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:gap-5 lg:mt-[2.5vw] lg:grid-cols-3 lg:gap-[1.2vw]">
          {packages.map((pkg) => (
            <PackageCard key={pkg.number} {...pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}