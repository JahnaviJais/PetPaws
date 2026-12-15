import PopularProducts from "../components/home/PopularProducts";
import ClosingCTA from "../components/products/ClosingCTA";
import ProductsHero from "../components/products/ProductHero";
import WhyChooseProducts from "../components/products/WhyChooseProducts";

export default function OurProducts() {
  return (
    <>
      <ProductsHero />
      <WhyChooseProducts/>
      <PopularProducts />
      <ClosingCTA />
    </>
  );
}