
export default function JourneyCard({ number, title, description, color }) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl p-5 sm:rounded-[22px] sm:p-5 lg:p-[clamp(1rem,1.2vw,1.5rem)] ${color}`}
    >
      {/* Number and Decorative Line */}
      <div className="mb-6 flex items-center gap-3 lg:mb-7">
        <span className="text-sm font-bold lg:text-fluid-eyebrow">
          {number}
        </span>

        <span className="h-px w-12 bg-forest/60" />
      </div>

      {/* Milestone Content */}
      <h3 className="mb-2 text-base font-extrabold leading-[1.3] sm:text-lg lg:text-[clamp(1.125rem,1.4vw,1.65rem)]">
        {title}
      </h3>

      <p className="text-sm leading-[1.5] sm:text-base lg:text-[clamp(0.875rem,0.95vw,1.125rem)]">
        {description}
      </p>
    </article>
  );
}