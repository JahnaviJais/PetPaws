export default function ServiceFeatureTags({ features = [] }) {
    return (
        <div className="mt-4 flex flex-wrap gap-2">
            {features.map((feature) => (
                <span
                key={feature}
                className="rounded-md bg-sand/80 px-3 py-2 text-[11px] font-bold leading-tight text-forest sm:text-xs lg:text-sm"
                >
                {feature}
                </span>
            ))}
        </div>
    );
}
