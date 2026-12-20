import ServiceFeatureTags from "./ServiceFeatureTags";

export default function ServiceRow({
  number,
  title,
  description,
  features,
  image,
  imageAlt,
  reverse = false,
}) {
    return (
        <article className="w-full bg-linen py-6 sm:py-8 lg:py-[3vw]">

            {/* Centered Content */}
            <div className="mx-auto grid w-full max-w-[1500px] grid-cols-1 items-center gap-5 px-4 sm:px-6 md:grid-cols-2 md:gap-8 lg:gap-[5%] lg:px-8">

                {/* Image */}
                <div
                    className={`h-[240px] overflow-hidden rounded-2xl sm:h-[300px] sm:rounded-[24px] md:h-[380px] lg:h-auto ${
                        reverse ? "md:order-2" : "md:order-1"
                    }`}
                >
                    <img
                        src={image}
                        alt={imageAlt}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 hover:scale-105 lg:aspect-[1.5/1]"
                    />
                </div>

                {/* Content */}
                <div
                    className={`flex flex-col items-start ${
                        reverse ? "md:order-1" : "md:order-2"
                    }`}
                >
                    <span className="mb-3 inline-flex rounded-md bg-sand px-3 py-1 text-xs font-extrabold tracking-wider sm:mb-4 sm:text-sm">
                        {number}
                    </span>

                    <h3 className="text-xl font-extrabold leading-tight sm:text-2xl lg:text-fluid-title">
                        {title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-forest/75 sm:text-base lg:text-fluid-small">
                        {description}
                    </p>

                    <ServiceFeatureTags features={features} />
                </div>

            </div>
        </article>
    );
}