import { Link } from "react-router-dom";

export default function ArticleCard({ number, category, title, text, image, to = "/blog" }) {
  return (
    <article className="flex flex-col gap-5 rounded-[2rem] bg-cream p-4 xl:min-h-[703px] min-[1700px]:gap-6">
      <img
        src={image}
        alt={title}
        loading="lazy"
        className="aspect-[376/280] w-full rounded-3xl object-cover"
      />

      <p className="text-sm font-bold uppercase leading-[1.4] md:text-base min-[1700px]:text-lg">
        {number} · {category}
      </p>

      <h3 className="text-xl font-bold leading-[1.4] min-[1700px]:text-2xl">
        {title}
      </h3>

      <p className="text-base leading-[1.4] md:text-lg min-[1700px]:text-2xl">
        {text}
      </p>

      {/* mt-auto pins the button to the bottom so all four line up */}
      <Link
        to={to}
        className="mt-auto inline-flex w-fit rounded-full bg-forest px-4 py-3 text-lg font-bold leading-[1.4] text-cream transition-opacity hover:opacity-90 min-[1700px]:py-4 min-[1700px]:text-2xl"
      >
        Read Article
      </Link>
    </article>
  );
}