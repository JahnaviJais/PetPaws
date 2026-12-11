import SectionIntro from "../ui/SectionIntro";
import ArticleCard from "../ui/ArticleCard";

import petVisit from "../../assets/home/pet-visit.jpg";
import grooming from "../../assets/home/grooming.jpg";
import nutrition from "../../assets/home/nutrition.jpg";
import playtime from "../../assets/home/playtime.jpg";

const articles = [
  {
    category: "Health & Wellness",
    title: "5 Signs Your Pet Needs a Vet Visit",
    text: "Learn to recognize common warning signs and understand when your furry friend needs professional attention.",
    image: petVisit,
  },
  {
    category: "Grooming",
    title: "Simple Grooming Tips Every Pet Parent Should Know",
    text: "Keep your pet clean, comfortable, and looking their best with these easy everyday grooming habits.",
    image: grooming,
  },
  {
    category: "Pet Nutrition",
    title: "A Healthy Diet for a Happy and Active Pet",
    text: "Discover the basics of balanced pet nutrition, healthy feeding routines, and choosing suitable food.",
    image: nutrition,
  },
  {
    category: "Exercise & Play",
    title: "Why Daily Playtime Matters for Your Pet",
    text: "Keep your pet active, mentally stimulated, and happy with simple activities and playtime ideas.",
    image: playtime,
  },
];

export default function PetCareTips() {
  return (
    <section className="bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5.2vw,100px)]">
      <div className="mx-auto max-w-[1728px]">
        <SectionIntro
          eyebrow="Pawsome knowledge"
          title="Little Tips for Happier, Healthier Pets."
          text="From everyday grooming to nutrition and wellness, explore simple expert tips to give your furry friends the love and care they deserve."
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-[min(3.1vw,60px)] xl:grid-cols-4 xl:gap-[min(1.67vw,32px)]">
          {articles.map((article, i) => (
            <ArticleCard
              key={article.title}
              number={String(i + 1).padStart(2, "0")}
              {...article}
            />
          ))}
        </div>
      </div>
    </section>
  );
}