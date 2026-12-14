export default function SectionIntro({
  eyebrow,
  title,
  text,
  className = "",
  eyebrowClassName = "",
  textClassName = "",
}) {
  return (
    <div className={`flex flex-col gap-4 lg:gap-[min(1.25vw,24px)] ${className}`}>
      <p className={`text-base font-bold uppercase leading-[1.4] lg:text-fluid-eyebrow ${eyebrowClassName}`}>
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-[1.12] md:text-4xl lg:text-fluid-h2">
        {title}
      </h2>
      {text && (
        <p className={`max-w-[1450px] text-base leading-[1.4] md:text-lg lg:text-fluid-lead ${textClassName}`}>
          {text}
        </p>
      )}
    </div>
  );
}