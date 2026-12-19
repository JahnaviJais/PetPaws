import { Link } from "react-router-dom";

export default function ProductCard({ name, image, to = "/shop" }) {
  return (
    <article className="flex flex-col rounded-[2rem] bg-cream px-4 pb-2 pt-4">

      {/* Product Image */}
      <Link to={to} className="block overflow-hidden rounded-3xl">
        <img
          src={image}
          alt={name}
          loading="lazy"
          className="aspect-[376/300] w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </Link>

      {/* Product Name */}
      <div className="px-2.5 py-5">
        <h3 className="text-xl font-bold leading-[1.4] lg:text-fluid-card">
          {name}
        </h3>
      </div>

    </article>
  );
}