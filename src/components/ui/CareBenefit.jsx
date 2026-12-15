export default function CareBenefit({
  number,
  title,
  description,
  align = "left",
}) {
    return (
        <div
            className={`flex flex-col ${
                align === "right"
                ? "md:items-end md:text-right"
                : "md:items-start md:text-left"
            } items-center text-center`}
        >
            <span className="mb-2 text-sm font-extrabold text-ochre sm:text-base lg:text-fluid-title-sm">
                {number}
            </span>

            <h3 className="mb-2 text-[clamp(0.7rem,3.4vw,1rem)] font-extrabold leading-tight sm:text-lg lg:text-fluid-title">
                {title}
            </h3>

            <p className="max-w-[280px] text-xs leading-relaxed text-forest/75 sm:text-sm lg:text-fluid-small">
                {description}
            </p>
        </div>
    );
}