export default function PetSizeItem({ number, title, weight, description }) {
  return (
    <div className="grid grid-cols-[auto_1fr] items-baseline gap-x-4 border-t border-forest/15 pt-6 first:border-t-0 first:pt-0 lg:gap-x-[min(1.2vw,22px)] lg:border-l lg:border-t-0 lg:pl-[min(2vw,38px)] lg:pt-0 lg:first:border-l-0 lg:first:pl-0">
      <span className="text-2xl font-extrabold leading-none lg:text-[clamp(1.5rem,2.2vw,2.8rem)]">
        {number}
      </span>
      <h3 className="text-xl font-extrabold leading-[1.3] lg:text-[clamp(1.1rem,1.4vw,1.75rem)]">
        {title}
      </h3>

      <p className="col-start-2 mt-2 text-base font-bold leading-[1.4] lg:mt-[min(0.6vw,12px)] lg:text-[clamp(0.9rem,1vw,1.25rem)]">
        {weight}
      </p>
      <p className="col-start-2 mt-2 text-base leading-[1.5] lg:mt-[min(0.9vw,16px)] lg:text-[clamp(0.9rem,1vw,1.25rem)]">
        {description}
      </p>
    </div>
  );
}