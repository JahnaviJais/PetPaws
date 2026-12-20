export default function ServiceFeatureTags({ features = [] }) {
    return (
        <div className="mt-4 flex flex-wrap gap-2">
            {features.map((feature) => (
                <span
                key={feature}
                className="w-fit rounded-md bg-sand/80 px-3 py-2 text-[11px] font-bold leading-tight text-forest sm:text-xs md:px-2 md:py-2 md:text-[10px] lg:px-3 lg:py-2 lg:text-sm"
                >
                {feature}
                </span>
            ))}
        </div>
    );
}