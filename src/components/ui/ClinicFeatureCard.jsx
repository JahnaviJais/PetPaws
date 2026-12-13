export default function ClinicFeatureCard({
  number,
  title,
  description,
  image,
}) {
  return (
    <article className="flex h-full flex-col rounded-2xl bg-cream p-3 sm:rounded-[22px] sm:p-4">

      {/* Image */}
      <div className="overflow-hidden rounded-xl sm:rounded-2xl">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="aspect-[1.4/1] w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Number */}
      <span className="mt-4 text-xs font-bold leading-[1.4] sm:mt-5 lg:text-sm text-forest">
        {number}
      </span>

      {/* Title */}
      <h3 className="mt-2 text-base font-extrabold leading-[1.3] sm:text-lg lg:text-fluid-small text-forest">
        {title}
      </h3>

      {/* Description */}
      <p className="mt-3 text-sm leading-[1.5] text-forest/85 lg:text-[clamp(0.875rem,0.95vw,1.125rem)]">
        {description}
      </p>

    </article>
  );
}