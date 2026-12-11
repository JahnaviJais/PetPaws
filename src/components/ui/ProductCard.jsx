import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

export default function ProductCard({ name, image, to = "/shop" }) {
  const [liked, setLiked] = useState(false);

  return (
    <article className="flex flex-col rounded-[2rem] bg-cream px-4 pb-2 pt-4">
      <Link to={to} className="block overflow-hidden rounded-3xl">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="aspect-[376/300] w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>

      <div className="flex items-start justify-between gap-3 px-2.5 py-5">
        <div className="flex flex-col gap-3">
          <h3 className="text-xl font-bold leading-[1.4] lg:text-fluid-card">
            {name}
          </h3>
          <Link
            to={to}
            className="text-base underline-offset-4 hover:underline lg:text-fluid-small"
          >
            View product
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setLiked((l) => !l)}
          aria-label={
            liked ? `Remove ${name} from favorites` : `Add ${name} to favorites`
          }
          aria-pressed={liked}
          className="flex size-7 shrink-0 items-center justify-center rounded-full bg-sand transition-colors hover:bg-ochre/40"
        >
          <Heart className={`size-4 ${liked ? "fill-forest" : ""}`} />
        </button>
      </div>
    </article>
  );
}
