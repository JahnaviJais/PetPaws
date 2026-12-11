import { Link } from "react-router-dom";

export default function ArticleCard({
  number,
  category,
  title,
  text,
  image,
  to = "/blog",
}) {
  return (
    // src/components/ui/ArticleCard.jsx — updated classes
    <article className="flex flex-col gap-5 rounded-[2rem] bg-cream p-4 lg:gap-[min(1.25vw,24px)]">
      {/* image unchanged */}
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="aspect-[376/280] w-full rounded-3xl object-cover"
      />

      <p className="text-sm font-bold uppercase leading-[1.4] md:text-base lg:text-fluid-small">
        {number} · {category}
      </p>

      <h3 className="text-xl font-bold leading-[1.4] lg:text-fluid-card">
        {title}
      </h3>

      <p className="text-base leading-[1.4] md:text-lg lg:text-fluid-lead">
        {text}
      </p>

      <Link
        to={to}
        className="mt-auto inline-flex w-fit rounded-full bg-forest px-4 py-3 text-lg font-bold leading-[1.4] text-cream transition-opacity hover:opacity-90 lg:px-[min(0.83vw,16px)] lg:py-[min(0.83vw,16px)] lg:text-fluid-card"
      >
        Read Article
      </Link>
    </article>
  );
}
