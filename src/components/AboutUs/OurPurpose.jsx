
import SectionIntro from "../ui/SectionIntro";
import PurposeCard from "../ui/PurposeCard";
import PurposeList from "../ui/PurposeList";

import {
  Target,
  Eye,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Users,
  Star,
  Sparkles,
  Sprout,
  PawPrint,
} from "lucide-react";

// Images
import purposePets from "../../assets/AboutUs/purpose-pets.png";
import missionDog from "../../assets/AboutUs/mission-dog.png";
import visionCat from "../../assets/AboutUs/vision-cat.png";

// Mission and Vision Content
const purposeCards = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Making Every Pet Feel Loved and Cared For.",
    description:
      "Our mission is to make quality pet care accessible, enjoyable, and convenient for every pet parent. Through thoughtfully selected products, reliable services, and a genuine passion for animals, we aim to support pets at every stage of their journey.",
    image: missionDog,
    theme: "mission",
  },
  {
    icon: Eye,
    label: "Our Vision",
    title: "A Happier World for Every Furry Friend.",
    description:
      "Our vision is to become a trusted destination for pet parents, where finding the right products, guidance, and everyday essentials feels effortless. We aspire to create a world where every pet receives the love, attention, and care they deserve.",
    image: visionCat,
    theme: "vision",
  },
];

// Key Commitments
const commitments = [
  {
    icon: Heart,
    text: "Putting pets' happiness and comfort first.",
  },
  {
    icon: ShoppingBag,
    text: "Offering carefully selected products that meet everyday pet needs.",
  },
  {
    icon: ShieldCheck,
    text: "Making pet care simpler and more convenient for families.",
  },
  {
    icon: Users,
    text: "Building lasting relationships with pet parents through trust and care.",
  },
];

// Our Aspirations
const aspirations = [
  {
    icon: Star,
    text: "Becoming a trusted name in the pet care community.",
  },
  {
    icon: Sparkles,
    text: "Making quality pet essentials easier to discover.",
  },
  {
    icon: Sprout,
    text: "Encouraging responsible and informed pet parenting.",
  },
  {
    icon: PawPrint,
    text: "Growing a community that celebrates the bond between pets and people.",
  },
];

export default function OurPurpose() {
  return (
    <section className="bg-cream px-5 pt-10 pb-8 sm:px-8 sm:pt-10 sm:pb-9 md:px-12 md:pt-10 md:pb-9 lg:px-[5%] lg:pt-[4vw] lg:pb-[3vw]">

      <div className="mx-auto max-w-[1800px]">

        {/* Section Introduction */}
        <SectionIntro
          eyebrow="Our Purpose & Promise"
          eyebrowClassName="w-fit rounded-full bg-[#FFDB99] px-4 py-1 text-xs lg:text-sm text-[#293226]"
          title="Driven by Love. Inspired by Every Paw."
          text="Everything we do comes from our love for animals and our belief that every pet deserves a happy, healthy, and fulfilling life. Our mission and vision guide us in making pet care a more thoughtful and joyful experience for pets and their families."
          className="mx-auto max-w-[1100px] items-center gap-2 text-center lg:gap-3 text-[#293226]"
        />

        {/* Center Pet Image */}
        <div className="relative mx-auto flex h-[125px] max-w-[400px] items-end justify-center sm:mt-2 sm:h-[155px] lg:h-[175px]">

          <img
            src={purposePets}
            alt="A happy dog and cat together"
            loading="lazy"
            className="relative z-10 h-full w-auto max-w-[90%] object-contain object-bottom"
          />
        </div>

        {/* Mission and Vision Cards */}
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:mt-8 lg:gap-[2vw]">

          {purposeCards.map((card) => (
            <PurposeCard
              key={card.label}
              {...card}
            />
          ))}

        </div>

        {/* Commitments and Aspirations */}
        <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 md:grid-cols-2 md:gap-10 lg:mt-10 lg:gap-[5%]">

          <PurposeList
            title="Key Commitments"
            items={commitments}
            iconBackground="bg-[#E4E7B5]"
          />

          <PurposeList
            title="Our Aspirations"
            items={aspirations}
            iconBackground="bg-[#FBDDB2]"
          />

        </div>

      </div>
    </section>
  );
}