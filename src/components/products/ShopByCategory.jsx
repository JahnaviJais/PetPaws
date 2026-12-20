import { useEffect, useMemo, useRef, useState } from "react";
import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";
import { getShopCategories } from "../../queries/productQueries";
import { urlFor } from "../../lib/sanity";

export default function ShopByCategory({
  activeCategoryId,
  onCategoryChange,
  favorites,
  onToggleFavorite,
}) {
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchCategories() {
      try {
        const data = await getShopCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch Sanity categories:", err);
        setError("Unable to load products. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchCategories();
  }, []);

  const activeCategory = useMemo(
    () =>
      categories.find((c) => c.id === activeCategoryId) ||
      categories[0],
    [categories, activeCategoryId]
  );

  const visibleItems = useMemo(
    () =>
      (activeCategory?.items || []).map((item) => ({
        ...item,
        category: activeCategory.name,
        categoryId: activeCategory.id,
      })),
    [activeCategory]
  );

  useEffect(() => {
    if (!mobileFilterOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMobileFilterOpen(false);
      }
    };

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMobileFilterOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [mobileFilterOpen]);

  const handleMobileSelect = (categoryId) => {
    onCategoryChange(categoryId);
    setMobileFilterOpen(false);
  };

  if (loading) {
    return (
      <section className="bg-cream px-4 py-20 text-center">
        <p className="text-forest font-semibold">
          Loading products...
        </p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="bg-cream px-4 py-20 text-center">
        <p className="text-forest font-semibold">{error}</p>
      </section>
    );
  }

  if (!activeCategory) {
    return null;
  }

  return (
    <section id="shop-by-category" className="scroll-mt-24">
      {/* Intro Header on Cream */}
      <div className="bg-cream px-4 pb-8 pt-6 sm:px-8 md:pb-12 md:pt-8 lg:px-[min(5vw,96px)] lg:pb-[min(3.5vw,64px)] lg:pt-[min(2vw,36px)]">
        <div className="mx-auto max-w-[1728px]">
          <SectionIntro
            eyebrow="Explore our collection"
            eyebrowClassName="text-bark"
            title="Explore Essentials for Every Little Paw."
            text="Every pet has unique needs, from everyday nutrition and grooming to playtime, comfort, and little adventures. Explore our collection of pet essentials, thoughtfully organised to help you find the right products for your furry companion. Whether you're looking for daily necessities or something special, discover products that make pet parenting easier and every little paw happier."
          />
        </div>
      </div>

      {/* Sand Catalog Band: Mobile Dropdown Filter / Desktop Left Sidebar + Product Grid */}
      <div className="bg-sand px-4 py-8 sm:px-8 sm:py-12 md:py-14 lg:px-[min(5vw,96px)] lg:py-[min(4.2vw,80px)]">
        <div className="mx-auto grid max-w-[1728px] grid-cols-1 items-start gap-6 lg:grid-cols-[280px_1fr] xl:grid-cols-[310px_1fr] lg:gap-10">
          {/* Mobile / Small Screen Dropdown Category Filter */}
          <div ref={dropdownRef} className="relative lg:hidden">
            <button
              type="button"
              onClick={() => setMobileFilterOpen((open) => !open)}
              aria-expanded={mobileFilterOpen}
              aria-controls="mobile-category-dropdown"
              className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 rounded-2xl bg-cream px-4 py-3 text-left shadow-xs transition-colors hover:bg-linen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <span className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sand text-forest">
                  <SlidersHorizontal className="size-4" aria-hidden="true" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-bark">
                    Filter by Category
                  </span>
                  <span className="truncate text-sm font-extrabold text-forest sm:text-base">
                    {activeCategory.name}
                    <span className="ml-1.5 font-semibold text-bark tabular-nums">
                      ({activeCategory.items.length})
                    </span>
                  </span>
                </span>
              </span>

              <ChevronDown
                aria-hidden="true"
                className={`size-5 shrink-0 text-forest transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                  mobileFilterOpen ? "rotate-180" : "rotate-0"
                }`}
              />
            </button>

            {/* Sliding Dropdown Panel */}
            <div
              id="mobile-category-dropdown"
              aria-hidden={!mobileFilterOpen}
              className={`mt-2 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                mobileFilterOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "pointer-events-none grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden rounded-2xl">
                <ul
                  role="listbox"
                  aria-label="Product categories"
                  className={`flex flex-col gap-1.5 rounded-2xl bg-cream p-3 shadow-md transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                    mobileFilterOpen ? "translate-y-0" : "-translate-y-3"
                  }`}
                >
                  {categories.map((cat) => {
                    const isActive = cat.id === activeCategory.id;
                    return (
                      <li key={cat.id} role="option" aria-selected={isActive}>
                        <button
                          type="button"
                          tabIndex={mobileFilterOpen ? 0 : -1}
                          onClick={() => handleMobileSelect(cat.id)}
                          className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-left text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                            isActive
                              ? "bg-forest text-cream"
                              : "text-forest/90 hover:bg-sand/70"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            {isActive && (
                              <Check
                                className="size-4 shrink-0 text-sand"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate">{cat.name}</span>
                          </span>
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
              </div>
            </div>
          </div>

          {/* Desktop Left Sidebar Card */}
          <aside className="hidden rounded-[1.75rem] bg-cream p-6 lg:sticky lg:top-28 lg:block">
            <h3 className="text-lg font-extrabold text-forest">
              Filter by Category
            </h3>

            <ul className="mt-4 flex flex-col gap-1.5">
              {categories.map((cat) => {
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
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 sm:mb-5">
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

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 lg:gap-6">
              {visibleItems.map((item) => {
                return (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-[1.5rem] bg-cream p-3.5 transition-transform duration-200 hover:-translate-y-0.5 sm:p-4"
                  >
                    {/* Product Image */}
                    <div className="group relative overflow-hidden rounded-[1.125rem] bg-linen">
                      <img
                        src={urlFor(item.image).width(600).height(450).fit("crop").url()}
                        alt={item.name}
                        loading="lazy"
                        className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Card Footer */}
                    <div className="flex flex-1 items-start px-1 pb-1 pt-3.5 sm:px-1.5 sm:pt-4">
                      <div className="min-w-0">
                        <h4 className="text-base font-extrabold leading-snug text-forest lg:text-lg">
                          {item.name}
                        </h4>
                        <p className="mt-1 text-xs leading-relaxed text-forest/75 sm:text-sm">
                          {item.description}
                        </p>
                      </div>

                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Summary Footnote */}
            <p className="mt-7 text-center text-xs font-semibold text-forest/70 tabular-nums sm:mt-8 sm:text-sm">
              Showing {visibleItems.length} of {activeCategory.items.length}{" "}
              products in {activeCategory.name}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}