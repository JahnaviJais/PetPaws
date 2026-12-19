import { ArrowRight } from "lucide-react";

export default function VisitStep({
  title,
  description,
  image,
  imageAlt,
  showArrow = true,
}) {
  return (
    <article className="relative min-w-0">

      {/* Step Image */}
      <div className="relative mb-4 aspect-[1.3/1]">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          className="h-full w-full rounded-[22px] object-cover"
        />

        {showArrow && (
          <div className="absolute -right-4 top-1/2 z-10 hidden size-8 -translate-y-1/2 items-center justify-center rounded-full bg-sand text-forest shadow-sm lg:flex">
            <ArrowRight size={15} strokeWidth={2.5} />
          </div>
        )}
      </div>

      {/* Step Content */}
      <div className="flex flex-col gap-1.5">
        <h3 className="text-sm font-extrabold leading-tight sm:text-base lg:text-fluid-small">
          {title}
        </h3>

        <p className="max-w-[320px] text-xs leading-[1.5] text-bark sm:text-sm lg:text-fluid-small">
          {description}
        </p>
      </div>

    </article>
  );
}