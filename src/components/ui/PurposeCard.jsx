import { PawPrint } from "lucide-react";

export default function PurposeCard({
  icon: Icon,
  label,
  title,
  description,
  image,
  theme = "mission",
}) {
    const themes = {
        mission: {
        background: "bg-[#F1F2DA]",
        iconBackground: "bg-[#E4E7B5]",
        badge: "bg-[#FFDB99]",
        paw: "text-[#E4E7B5]",
        },
        vision: {
        background: "bg-[#FFF0DC]",
        iconBackground: "bg-[#FBDDB2]",
        badge: "bg-[#FFDB99]",
        paw: "text-[#FBDDB2]",
        },
    };

    const styles = themes[theme];

    return (
        <article className={`relative min-h-[340px] overflow-hidden rounded-[24px] p-5 pb-32 sm:p-7 sm:pb-36 lg:min-h-[370px] lg:p-[clamp(1.25rem,2vw,2rem)] lg:pb-40 ${styles.background}`}>
        {/* Header */}
            <div className="relative z-10 flex items-start gap-4">

                {/* Icon */}
                <div
                    className={`flex size-12 shrink-0 items-center justify-center rounded-full sm:size-14 ${styles.iconBackground}`}
                >
                    <Icon className="size-6 stroke-[1.5]" />
                </div>

                <div className="flex flex-col gap-1.5">
                    <span className={`w-fit rounded-full px-4 py-1 text-xs font-bold uppercase ${styles.badge}`}>
                    {label}
                    </span>

                    <h3 className="text-lg font-extrabold leading-[1.25] sm:text-xl md:min-h-[2.5em] lg:text-fluid-title">
                    {title}
                    </h3>
                </div>
            </div>

            {/* Description */}
            <p className="relative z-10 mt-5 max-w-[650px] text-sm leading-[1.5] sm:text-base lg:text-[clamp(0.875rem,0.95vw,1.125rem)]">
            {description}
            </p>

            {/* Decorative Paw Prints */}
            <PawPrint
                className={`absolute bottom-9 left-[10%] size-9 rotate-[-15deg] ${styles.paw}`}
            />

            <PawPrint
                className={`absolute bottom-10 right-[12%] size-10 rotate-[15deg] ${styles.paw}`}
            />

            {/* Pet Image */}
            <img
                src={image}
                alt=""
                loading="lazy"
                className="absolute bottom-0 left-1/2 z-10 h-[115px] w-auto max-w-[65%] -translate-x-1/2 object-contain object-bottom sm:h-[135px] lg:h-[145px]"
            />
        </article>
    );
}