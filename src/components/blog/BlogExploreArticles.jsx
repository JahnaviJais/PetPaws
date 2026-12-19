import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import { blogArticles, blogCategories } from "../../data/blogData";

const ARTICLES_PER_PAGE = 4;

export default function BlogExploreArticles({ onSelectArticle }) {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [menuOpen, setMenuOpen] = useState(false);
  const dropdownRef = useRef(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return blogArticles.filter((article) => {
      if (
        selectedCategory !== "All Categories" &&
        article.category !== selectedCategory
      ) {
        return false;
      }
      if (!query) return true;
      return (
        article.title.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query) ||
        article.author.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query)
      );
    });
  }, [selectedCategory, searchQuery]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE)
  );
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * ARTICLES_PER_PAGE;
  const visibleArticles = filteredArticles.slice(
    startIndex,
    startIndex + ARTICLES_PER_PAGE
  );

  const handlePageChange = (page) => {
    const nextPage = Math.max(1, Math.min(page, totalPages));
    if (nextPage === safePage) return;
    setCurrentPage(nextPage);
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const categoryCount =
    selectedCategory === "All Categories"
      ? blogArticles.length
      : blogArticles.filter((a) => a.category === selectedCategory).length;

  return (
    <section
      ref={sectionRef}
      id="explore-articles"
      className="scroll-mt-24 bg-cream px-4 pb-12 pt-4 sm:px-8 md:pb-16 lg:px-[min(5vw,96px)] lg:pb-[min(4.8vw,88px)] lg:pt-[min(2vw,36px)]"
    >
      <div className="mx-auto max-w-[1728px]">
        {/* Section Header */}
        <div className="max-w-[1100px]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ochre sm:text-sm lg:text-fluid-eyebrow">
            Explore by Category
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-3 lg:text-fluid-h2">
            Explore the World of <span className="text-ochre">Pet Care.</span>
          </h2>

          <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-lead">
            Every pet has different needs, and there&rsquo;s always something
            new to learn about caring for them. Whether you&rsquo;re looking for
            health advice, grooming inspiration, nutrition guidance, or everyday
            pet parenting tips, explore our categories to find helpful
            information for every little paw.
          </p>

          <h3 className="mt-6 text-lg font-extrabold text-forest sm:text-xl lg:mt-7 lg:text-fluid-card">
            Find What You&rsquo;re Looking For.
          </h3>
        </div>

        {/* Category Dropdown + Search Input + Count Toolbar */}
        <div className="mt-5 flex flex-col gap-3 border-y border-tan/70 py-4 sm:flex-row sm:items-center sm:gap-4 lg:mt-6 lg:py-5">
          {/* Dark Forest Category Dropdown */}
          <div ref={dropdownRef} className="relative shrink-0">
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              aria-expanded={menuOpen}
              aria-controls="blog-category-menu"
              className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-4 whitespace-nowrap rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-cream transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre sm:w-auto sm:min-w-[195px]"
            >
              <span>
                {selectedCategory}{" "}
                <span className="text-sand tabular-nums">({categoryCount})</span>
              </span>
              <ChevronDown
                className={`size-4 shrink-0 transition-transform duration-200 ${
                  menuOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {menuOpen && (
              <ul
                id="blog-category-menu"
                role="listbox"
                aria-label="Filter articles by category"
                className="absolute left-0 top-full z-30 mt-2 max-h-80 w-full min-w-[240px] overflow-y-auto rounded-2xl border border-forest/15 bg-forest p-2 text-cream shadow-xl"
              >
                {blogCategories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  const count =
                    cat === "All Categories"
                      ? blogArticles.length
                      : blogArticles.filter((a) => a.category === cat).length;

                  return (
                    <li key={cat} role="option" aria-selected={isActive}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedCategory(cat);
                          setCurrentPage(1);
                          setMenuOpen(false);
                        }}
                        className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-3.5 py-2 text-left text-sm font-semibold transition-colors ${
                          isActive
                            ? "bg-ochre text-forest font-bold"
                            : "text-cream/90 hover:bg-cream/10"
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          {isActive && <Check className="size-3.5 shrink-0" />}
                          <span>{cat}</span>
                        </span>
                        <span className="text-xs tabular-nums opacity-80">
                          {count}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Dark Forest Search Input */}
          <div className="relative flex-1">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search articles..."
              aria-label="Search articles"
              className="min-h-[44px] w-full rounded-full bg-forest py-2.5 pl-5 pr-16 text-sm font-medium text-cream placeholder:text-cream/60 focus:outline-2 focus:outline-offset-2 focus:outline-ochre"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCurrentPage(1);
                }}
                aria-label="Clear search"
                className="absolute right-10 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-cream/75 hover:text-cream"
              >
                <X className="size-4" />
              </button>
            )}
            <Search
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-ochre"
              aria-hidden="true"
            />
          </div>

          {/* Count Label */}
          <p className="shrink-0 text-right text-xs font-bold text-ochre tabular-nums sm:pl-2 sm:text-sm">
            {totalPages > 1
              ? `Showing ${startIndex + 1}–${Math.min(
                  startIndex + ARTICLES_PER_PAGE,
                  filteredArticles.length
                )} of ${filteredArticles.length}`
              : `${filteredArticles.length} ${
                  filteredArticles.length === 1 ? "article" : "articles"
                }`}
          </p>
        </div>

        {/* 2x2 Dark Forest Horizontal Article Cards */}
        {visibleArticles.length > 0 ? (
          <>
            <div className="mt-8 grid grid-cols-1 gap-5 lg:mt-10 lg:grid-cols-2 lg:gap-6">
              {visibleArticles.map((article) => (
                <article
                  key={article.id}
                  className="flex flex-col gap-4 rounded-[1.75rem] bg-forest p-4 text-cream transition-transform duration-200 hover:-translate-y-0.5 sm:flex-row sm:items-stretch sm:gap-6 sm:p-5"
                >
                  {/* Left Photo */}
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="group block w-full shrink-0 cursor-pointer overflow-hidden rounded-[1.25rem] bg-cream/10 text-left sm:w-[44%]"
                    aria-label={`Read ${article.title}`}
                  >
                    <img
                      src={article.cardImage}
                      alt={article.title}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105 sm:h-full"
                    />
                  </button>

                  {/* Right Text */}
                  <div className="flex flex-1 flex-col justify-between py-1 pr-1 sm:py-2">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-ochre sm:text-xs">
                        <span>{article.date}</span>
                        <span
                          aria-hidden="true"
                          className="mx-1.5 text-cream/40"
                        >
                          &middot;
                        </span>
                        <span className="text-sand">{article.category}</span>
                      </p>

                      <h3 className="mt-2 text-lg font-extrabold leading-snug text-cream sm:text-xl lg:text-fluid-card">
                        {article.title}
                      </h3>

                      <p className="mt-2 text-xs font-medium text-cream/70 sm:text-sm">
                        By {article.author}
                        <span aria-hidden="true" className="mx-1.5">
                          &middot;
                        </span>
                        <span className="tabular-nums">{article.readTime}</span>
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectArticle(article)}
                      className="mt-5 inline-flex w-fit cursor-pointer items-center gap-2 border-b border-ochre/70 pb-1 text-sm font-bold text-ochre transition-colors hover:border-cream hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre"
                    >
                      <span>Read Full Blog</span>
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <nav
                aria-label="Blog articles pagination"
                className="mt-8 flex items-center justify-center gap-2 sm:mt-10 sm:gap-2.5"
              >
                <button
                  type="button"
                  onClick={() => handlePageChange(safePage - 1)}
                  disabled={safePage === 1}
                  aria-label="Previous page"
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-tan bg-cream px-3.5 py-2 text-xs font-bold text-forest transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-cream sm:px-4 sm:text-sm"
                >
                  <ChevronLeft className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Prev</span>
                </button>

                <div className="flex items-center gap-1.5 sm:gap-2">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const page = index + 1;
                    const isActive = page === safePage;
                    return (
                      <button
                        key={page}
                        type="button"
                        onClick={() => handlePageChange(page)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={`Page ${page}`}
                        className={`flex size-10 cursor-pointer items-center justify-center rounded-full text-sm font-bold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest ${
                          isActive
                            ? "bg-forest text-cream"
                            : "border border-tan bg-cream text-forest hover:bg-sand"
                        }`}
                      >
                        {page}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => handlePageChange(safePage + 1)}
                  disabled={safePage === totalPages}
                  aria-label="Next page"
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1 rounded-full border border-tan bg-cream px-3.5 py-2 text-xs font-bold text-forest transition-colors hover:bg-sand disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:bg-cream sm:px-4 sm:text-sm"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </nav>
            )}
          </>
        ) : (
          <div className="mt-8 rounded-[1.75rem] bg-linen px-6 py-12 text-center">
            <p className="text-lg font-extrabold text-forest">
              No matching articles found.
            </p>
            <p className="mt-1.5 text-sm text-forest/75">
              Try a different keyword or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All Categories");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="mt-5 cursor-pointer rounded-full bg-forest px-6 py-2 text-xs font-bold uppercase text-cream transition-opacity hover:opacity-90"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
