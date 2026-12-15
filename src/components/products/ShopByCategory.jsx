import { useMemo } from "react";
import { Heart } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";
import { productCategories } from "../../data/productsData";

export default function ShopByCategory({
  activeCategoryId,
  onCategoryChange,
  favorites,
  onToggleFavorite,
}) {
  const activeCategory = useMemo(
    () =>
      productCategories.find((c) => c.id === activeCategoryId) ||
      productCategories[0],
    [activeCategoryId]
  );

  const visibleItems = useMemo(
    () =>
      activeCategory.items.map((item) => ({
        ...item,
        category: activeCategory.name,
        categoryId: activeCategory.id,
      })),
    [activeCategory]
  );

  return (
    <section id="shop-by-category" className="scroll-mt-24">
      {/* Intro Header on Cream */}
      <div className="bg-cream px-4 pb-10 pt-6 sm:px-8 md:pb-12 md:pt-8 lg:px-[min(5vw,96px)] lg:pb-[min(3.5vw,64px)] lg:pt-[min(2vw,36px)]">
        <div className="mx-auto max-w-[1728px]">
          <SectionIntro
            eyebrow="Explore our collection"
            eyebrowClassName="text-bark"
            title="Explore Essentials for Every Little Paw."
            text="Every pet has unique needs, from everyday nutrition and grooming to playtime, comfort, and little adventures. Explore our collection of pet essentials, thoughtfully organised to help you find the right products for your furry companion. Whether you're looking for daily necessities or something special, discover products that make pet parenting easier and every little paw happier."
          />
        </div>
      </div>

      {/* Sand Catalog Band: Left Filter Sidebar + Right 3-Column Product Grid */}
      <div className="bg-sand px-4 py-10 sm:px-8 md:py-14 lg:px-[min(5vw,96px)] lg:py-[min(4.2vw,80px)]">
        <div className="mx-auto grid max-w-[1728px] grid-cols-1 items-start gap-8 lg:grid-cols-[280px_1fr] xl:grid-cols-[310px_1fr] lg:gap-10">
          {/* Left Sidebar Card */}
          <aside className="rounded-[1.75rem] bg-cream p-5 sm:p-6 lg:sticky lg:top-28">
            <h3 className="text-lg font-extrabold text-forest">
              Filter by Category
            </h3>

            <ul className="mt-4 flex flex-col gap-1.5">
              {productCategories.map((cat) => {
                const isActive = cat.id === activeCategory.id;
                return (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => onCategoryChange(cat.id)}
                      aria-pressed={isActive}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-full px-4 py-2.5 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                        isActive
                          ? "bg-forest text-cream"
                          : "text-forest/85 hover:bg-sand/70 hover:text-forest"
                      }`}
                    >
                      <span className="truncate">{cat.name}</span>
                      <span
                        className={`shrink-0 text-xs tabular-nums ${
                          isActive ? "text-sand" : "text-bark"
                        }`}
                      >
                        {cat.items.length}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          {/* Right Product Grid Column */}
          <div>
            {/* Category Title & Count Row */}
            <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-extrabold text-forest sm:text-xl lg:text-fluid-card">
                <span>{activeCategory.name}</span>
                <span aria-hidden="true" className="mx-2 font-normal text-bark">
                  &middot;
                </span>
                <span className="font-bold text-forest/75 tabular-nums">
                  {visibleItems.length}{" "}
                  {visibleItems.length === 1 ? "product" : "products"}
                </span>
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 lg:gap-6">
              {visibleItems.map((item) => {
                const isLiked = favorites.has(item.id);
                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-[1.5rem] bg-cream p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-4"
                  >
                    {/* Product Image */}
                    <div className="group relative overflow-hidden rounded-[1.125rem] bg-linen">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Card Footer */}
                    <div className="flex flex-1 items-start justify-between gap-3 px-1.5 pb-1 pt-4">
                      <div className="min-w-0">
                        <h4 className="text-base font-extrabold leading-snug text-forest lg:text-lg">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-forest/75 sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleFavorite(item.id)}
                        aria-label={
                          isLiked
                            ? `Remove ${item.name} from favorites`
                            : `Save ${item.name} to favorites`
                        }
                        aria-pressed={isLiked}
                        className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-sand/70 text-ochre transition-colors hover:bg-ochre/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
                      >
                        <Heart
                          className={`size-4 ${isLiked ? "fill-ochre text-ochre" : ""}`}
                        />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Summary Footnote */}
            <p className="mt-8 text-center text-xs font-semibold text-forest/70 tabular-nums sm:text-sm">
              Showing {visibleItems.length} of {activeCategory.items.length}{" "}
              products in {activeCategory.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
