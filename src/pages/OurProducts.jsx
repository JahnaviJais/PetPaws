import { useState } from "react";
import PopularProducts from "../components/home/PopularProducts";
import ClosingCTA from "../components/products/ClosingCTA";
import ProductsHero from "../components/products/ProductHero";
import ShopByCategory from "../components/products/ShopByCategory";
import WhyChooseProducts from "../components/products/WhyChooseProducts";
import { productCategories } from "../data/productsData";

export default function OurProducts() {
  const [activeCategoryId, setActiveCategoryId] = useState(
    productCategories[0].id
  );
  const [favorites, setFavorites] = useState(() => new Set());

  const toggleFavorite = (productId) => {
    setFavorites((currentFavorites) => {
      const nextFavorites = new Set(currentFavorites);
      if (nextFavorites.has(productId)) {
        nextFavorites.delete(productId);
      } else {
        nextFavorites.add(productId);
      }
      return nextFavorites;
    });
  };

  return (
    <>
      <ProductsHero />
      <ShopByCategory
        activeCategoryId={activeCategoryId}
        onCategoryChange={setActiveCategoryId}
        favorites={favorites}
        onToggleFavorite={toggleFavorite}
      />
      <WhyChooseProducts />
      <PopularProducts />
      <ClosingCTA />
    </>
  );
}