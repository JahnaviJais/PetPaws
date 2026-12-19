import { Link } from "react-router-dom";

const base =
  "inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full font-bold uppercase transition-colors";

const variants = {
  dark: "bg-forest text-cream hover:bg-forest/90",
  light: "bg-cream text-forest hover:bg-sand",
};

const sizes = {
  sm: "gap-1 px-5 py-3 text-xs max-[370px]:gap-1 max-[370px]:px-3 max-[370px]:py-2 max-[370px]:text-[9px] sm:gap-2 sm:px-6 sm:text-sm",
  md: "gap-2 px-8 py-3 text-lg md:px-10 md:text-2xl",
};

export default function Button({
  to,
  href,
  size = "md",
  variant = "dark",
  children,
  className = "",
  ...props
}) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  // href: in-page anchors (e.g. "#contact-form") and external links
  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}