import { Check } from "lucide-react";

export default function PackageCard({
  number,
  tag,
  title,
  subtitle,
  description,
  includesLabel,
  features,
  featured = false,
}) {
  return (
    <article
      className={`flex h-full flex-col rounded-2xl p-6 sm:p-7 lg:rounded-[min(1.25vw,24px)] lg:p-[min(1.7vw,32px)] ${
        featured ? "bg-ochre" : "bg-linen"
      }`}
    >
      {/* Number / tag */}
      <p className="text-xs font-bold uppercase leading-[1.4] lg:text-[clamp(0.75rem,0.8vw,1rem)]">
        {number} / {tag}
      </p>

      {/* Title + subtitle */}
      <h3 className="mt-4 text-2xl font-extrabold leading-[1.2] lg:mt-[min(1.2vw,22px)] lg:text-[clamp(1.5rem,2vw,2.4rem)]">
        {title}
      </h3>
      <p className="mt-3 text-lg font-bold leading-[1.3] lg:mt-[min(0.8vw,16px)] lg:text-fluid-card">
        {subtitle}
      </p>

      {/* Description */}
      <p className="mt-2 text-base leading-[1.5] lg:mt-[min(0.6vw,12px)] lg:text-[clamp(0.95rem,1.05vw,1.3rem)]">
        {description}
      </p>

      {/* Includes */}
      <p className="mt-6 text-base font-bold lg:mt-[min(2.2vw,42px)] lg:text-[clamp(0.95rem,1.05vw,1.3rem)]">
        {includesLabel}
      </p>

      <ul className="mt-3 flex flex-col gap-2 lg:mt-[min(0.9vw,16px)] lg:gap-[min(0.6vw,12px)]">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-base leading-[1.4] lg:text-[clamp(0.95rem,1.05vw,1.3rem)]"
          >
            <Check
              className="mt-[0.2em] size-4 shrink-0 stroke-[2.5] lg:size-[1.1em]"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}