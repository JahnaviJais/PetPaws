import { ArrowRight } from "lucide-react";
import { blogArticles } from "../../data/blogData";

export default function FreshReads({ onSelectArticle }) {
  const [featured, second, third] = blogArticles;

  return (
    <section className="bg-cream px-4 pb-12 pt-4 sm:px-8 md:pb-16 lg:px-[min(5vw,96px)] lg:pb-[min(5vw,92px)] lg:pt-[min(1.5vw,28px)]">
      <div className="mx-auto max-w-[1728px]">
        {/* Section Header */}
        <div className="max-w-[1100px]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ochre sm:text-sm lg:text-fluid-eyebrow">
            Latest From Our Blog
          </p>

          <h2 className="mt-2.5 text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-3 lg:text-fluid-h2">
            Fresh Reads for{" "}
            <span className="text-ochre">Curious Pet Parents.</span>
          </h2>

          <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-lead">
            There&rsquo;s always something new to discover when it comes to
            caring for your furry companion. Explore our latest articles filled
            with helpful advice, simple insights, and practical tips to make
            everyday life with your pet even happier and a little more
            rewarding.
          </p>
        </div>

        {/* Asymmetric Bento Grid: 1 Large Left + 2 Stacked Right */}
        <div className="mt-9 grid grid-cols-1 gap-5 lg:mt-11 lg:grid-cols-[1.08fr_0.92fr] lg:gap-6">
          {/* Left Featured Card */}
          <button
            type="button"
            onClick={() => onSelectArticle(featured)}
            className="group relative flex min-h-[360px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] bg-forest text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre sm:min-h-[440px] lg:min-h-[540px]"
          >
            <img
              src={featured.image}
              alt={featured.title}
              loading="lazy"
              className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/35" />

            {/* Top Meta Row */}
            <div className="relative z-10 flex items-center justify-between gap-4 p-5 sm:p-7">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-cream drop-shadow-xs sm:text-sm">
                {featured.category}
              </span>
              <span className="text-xs font-semibold text-cream/90 tabular-nums sm:text-sm">
                {featured.readTime}
              </span>
            </div>

            {/* Bottom Title + Arrow */}
            <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-7 lg:p-8">
              <div>
                <h3 className="max-w-[16ch] text-2xl font-extrabold leading-[1.15] text-cream sm:text-3xl lg:text-fluid-title">
                  {featured.title}
                </h3>
                <p className="mt-2.5 text-xs font-semibold text-cream/85 sm:text-sm">
                  {featured.date}
                  <span aria-hidden="true" className="mx-2">
                    &middot;
                  </span>
                  By {featured.author}
                </p>
              </div>

              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ochre text-forest transition-transform duration-200 group-hover:translate-x-1 sm:size-12">
                <ArrowRight className="size-5" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Right Column: 2 Stacked Overlay Cards */}
          <div className="grid grid-cols-1 gap-5 lg:grid-rows-2 lg:gap-6">
            {[second, third].map((article) => (
              <button
                key={article.id}
                type="button"
                onClick={() => onSelectArticle(article)}
                className="group relative flex min-h-[240px] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[2rem] bg-forest text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ochre lg:min-h-0"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/35" />

                {/* Top Meta Row */}
                <div className="relative z-10 flex items-center justify-between gap-4 p-5 sm:p-6">
                  <span className="text-xs font-bold uppercase tracking-[0.12em] text-cream drop-shadow-xs">
                    {article.category}
                  </span>
                  <span className="text-xs font-semibold text-cream/90 tabular-nums">
                    {article.readTime}
                  </span>
                </div>

                {/* Bottom Title + Arrow */}
                <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <h3 className="text-xl font-extrabold leading-snug text-cream sm:text-2xl lg:text-fluid-card">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-semibold text-cream/85 sm:text-sm">
                      {article.date}
                      <span aria-hidden="true" className="mx-2">
                        &middot;
                      </span>
                      By {article.author}
                    </p>
                  </div>

                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ochre text-forest transition-transform duration-200 group-hover:translate-x-1">
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
