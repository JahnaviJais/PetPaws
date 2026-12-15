import SectionIntro from "../ui/SectionIntro";
import PetSizeItem from "../ui/PetSizeItem";

const sizes = [
  {
    number: "01",
    title: "Small Pets",
    weight: "Suggested weight: Up to 10 kg",
    description:
      "Perfect for little companions who enjoy a cozy, comfortable space to relax and feel at home.",
  },
  {
    number: "02",
    title: "Medium Pets",
    weight: "Suggested weight: 10–25 kg",
    description:
      "Ideal for pets who need a little more room to stretch, move around, and enjoy their stay.",
  },
  {
    number: "03",
    title: "Large Pets",
    weight: "Suggested weight: Above 25 kg",
    description:
      "Designed for bigger companions who need spacious accommodation and enough room to rest comfortably.",
  },
];

export default function PetSizes() {
  return (
    <section className="bg-sand px-5 py-10 sm:px-8 md:px-12 lg:px-[5%] lg:py-[3.5vw]">
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Find their perfect space"
          title="Every Paw Has Its Perfect Space."
          text="Every pet is unique, and their comfort matters at every step of their stay. Whether you have a tiny little companion or a large furry friend, we help you find accommodation that suits their size, needs, and personality. Choose your pet's size to explore the most suitable stay options and make their boarding experience comfortable and enjoyable."
          className="max-w-[1500px] gap-2 lg:gap-3"
        />

        <div className="mt-8 grid grid-cols-1 gap-6 lg:mt-[2.5vw] lg:grid-cols-3 lg:gap-0">
          {sizes.map((size) => (
            <PetSizeItem key={size.number} {...size} />
          ))}
        </div>
      </div>
    </section>
  );
}