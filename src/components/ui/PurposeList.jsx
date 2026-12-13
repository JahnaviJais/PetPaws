export default function PurposeList({ title, items, iconBackground = "bg-[#E8EBD4]" }) {
  return (
    <div className="flex flex-col">

      {/* List Heading */}
      <span className="mb-3 w-fit rounded-full bg-[#F4D88E] px-4 py-1 text-sm font-extrabold">
        {title}
      </span>

      {/* List Items */}
      <div className="flex flex-col gap-3">
        {items.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              className="flex items-center gap-3"
            >
              {/* Icon */}
              <div className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${iconBackground}`}>
                <Icon className="size-4 stroke-[1.7]" />
              </div>

              {/* Description */}
              <p className="text-sm leading-[1.4] sm:text-base lg:text-[clamp(0.8rem,0.9vw,1.05rem)]">
                {item.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}