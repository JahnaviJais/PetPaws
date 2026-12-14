import { Check } from "lucide-react";

export default function StayCard({ number, title, description, features, image }) {
  return (
    <article className="flex h-full flex-col">
      {/* Image */}
      <div className="overflow-hidden rounded-2xl lg:rounded-[min(1.25vw,24px)]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          className="aspect-[1.85/1] w-full object-cover"
        />
      </div>

      {/* Number + title */}
      <div className="mt-5 flex items-baseline gap-4 lg:mt-[min(1.25vw,24px)] lg:gap-[min(1.5vw,28px)]">
        <span className="text-xs font-bold text-bark lg:text-sm">{number}</span>
        <h3 className="text-xl font-extrabold leading-[1.3] lg:text-fluid-title">
          {title}
        </h3>
      </div>

      {/* Description */}
      <p className="mt-3 text-base leading-[1.5] text-forest/85 lg:mt-[min(0.9vw,16px)] lg:text-[clamp(0.95rem,1.1vw,1.35rem)]">
        {description}
      </p>

      {/* Features */}
      <ul className="mt-5 flex flex-col gap-2 border-t border-line pt-5 lg:mt-[min(1.5vw,28px)] lg:gap-[min(0.6vw,12px)] lg:pt-[min(1.5vw,28px)]">
        {features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-3 text-base leading-[1.4] lg:text-[clamp(0.9rem,1vw,1.25rem)]"
          >
            <Check className="mt-[0.2em] size-4 shrink-0 stroke-[2.5] lg:size-[1.1em]" aria-hidden="true" />
            {feature}
          </li>
        ))}
      </ul>
    </article>
  );
}