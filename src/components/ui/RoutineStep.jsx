export default function RoutineStep({ time, title, text }) {
  return (
    <li>
      {/* Timeline dot + line */}
      <div className="flex items-center">
        <span className="size-2 shrink-0 rounded-full bg-sand lg:size-[min(0.6vw,11px)]" />
        <span className="h-px flex-1 bg-sand/25" />
      </div>

      <p className="mt-5 text-xs font-bold uppercase text-sand lg:mt-[min(1.5vw,28px)] lg:text-[clamp(0.75rem,0.8vw,1rem)]">
        {time}
      </p>
      <h3 className="mt-2 text-xl font-extrabold leading-[1.3] lg:mt-[min(0.7vw,12px)] lg:text-fluid-title-sm">
        {title}
      </h3>
      <p className="mt-2 max-w-[22em] text-base leading-[1.5] text-cream/85 lg:mt-[min(0.7vw,12px)] lg:text-[clamp(0.9rem,1vw,1.25rem)]">
        {text}
      </p>
    </li>
  );
}