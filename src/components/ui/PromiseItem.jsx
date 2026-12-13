export default function PromiseItem({ number, title, description }) {
  return (
    <div className="grid grid-cols-[28px_1fr] gap-3 border-t border-line py-4 sm:grid-cols-[32px_1fr] sm:gap-5 lg:grid-cols-[30px_1fr_1.5fr] lg:items-baseline lg:gap-4 lg:py-[clamp(0.85rem,1.1vw,1.35rem)]">

      {/* Number */}
      <span className="text-xs font-bold tracking-wide text-bark lg:text-sm">
        {number}
      </span>

      {/* Title */}
      <h3 className="text-base font-extrabold leading-[1.3] lg:text-fluid-small">
        {title}
      </h3>

      {/* Description */}
      <p className="col-start-2 text-sm leading-[1.45] text-forest/80 lg:col-start-auto lg:text-fluid-small">
        {description}
      </p>

    </div>
  );
}