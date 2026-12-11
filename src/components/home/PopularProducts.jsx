import ProductCard from "../ui/ProductCard";
import SectionIntro from "../ui/SectionIntro";

import dogFood from "../../assets/home/products/dog-food.png";
import catFood from "../../assets/home/products/cat-food.png";
import chewToy from "../../assets/home/products/chew-toy.png";
import dogCollar from "../../assets/home/products/dog-collar.png";
import groomingKit from "../../assets/home/products/grooming-kit.png";
import petBed from "../../assets/home/products/pet-bed.png";
import dogLeash from "../../assets/home/products/dog-leash.png";
import elizabethCollar from "../../assets/home/products/elizabeth-collar.png";

const products = [
  { name: "Premium Dog Food", image: dogFood },
  { name: "Healthy Cat Food", image: catFood },
  { name: "Chew Toy", image: chewToy },
  { name: "Premium Dog Collar", image: dogCollar },
  { name: "Pet Grooming Kit", image: groomingKit },
  { name: "Cozy Pet Bed", image: petBed },
  { name: "Everyday Dog Leash", image: dogLeash },
  { name: "Elizabeth Collar", image: elizabethCollar },
];

export default function PopularProducts() {
  return (
    <section className="bg-sand px-4 pb-16 pt-12 sm:px-8 lg:px-[min(5vw,96px)] lg:pb-[min(7.3vw,140px)] lg:pt-[min(3.7vw,71px)]">
      <div className="mx-auto max-w-[1728px]">
        <SectionIntro
          className="max-w-[1450px]"
          eyebrow="Shop our favorites"
          title="Popular Picks for Happy Paws."
          text="Discover the products pet parents love! From nutritious meals to playful toys and everyday essentials, find something special for your furry friend."
        />

        {/* Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mt-[min(4.7vw,90px)] lg:grid-cols-4 lg:gap-[min(1.67vw,32px)]">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}