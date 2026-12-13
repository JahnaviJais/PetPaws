import Button from "../ui/Button";

export default function CTA({
  title,
  description,
  buttonText,
  buttonTo,
  image,
  imageAlt = "",
}) {
  return (
    <section className="overflow-x-clip bg-cream px-3 pt-8 pb-8 sm:px-5 sm:pt-10 sm:pb-10 lg:px-[2%] lg:pt-[3vw] lg:pb-[3vw]">

      <div className="relative mx-auto flex min-h-[150px] max-w-[1856px] items-center rounded-[24px] bg-ochre px-6 py-8 sm:px-8 md:min-h-[180px] md:px-10 lg:min-h-[220px] lg:rounded-[36px] lg:px-[3%]">

        {/* Content */}
        <div className="relative z-20 max-w-[82%] md:max-w-[75%] lg:max-w-[78%]">
          <h2 className="text-xl font-extrabold leading-tight sm:text-2xl lg:text-fluid-title">
            {title}
          </h2>

          <p className="mt-2 max-w-[850px] text-xs leading-relaxed sm:text-sm lg:text-fluid-small">
            {description}
          </p>

          <div className="mt-4">
            <Button to={buttonTo} size="sm">
              {buttonText}
            </Button>
          </div>
        </div>

        {/* Decorative Pet Image */}
        {image && (
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="absolute -bottom-8 right-[2%] z-10 h-[115%] w-auto max-w-[35%] object-contain object-bottom sm:-bottom-10 sm:right-[3%] sm:h-[125%] md:h-[130%] lg:bottom-[-3vw] lg:right-[5%] lg:h-[140%]"
          />
        )}

      </div>
    </section>
  );
}