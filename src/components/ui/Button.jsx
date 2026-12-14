import { Link } from "react-router-dom";

const base =
  "inline-flex items-center justify-center whitespace-nowrap rounded-full bg-forest font-bold uppercase text-cream transition-opacity hover:opacity-90";

const sizes = {
  sm: "px-6 py-2 text-sm md:px-7 md:py-2.5 md:text-lg",
  md: "px-8 py-3 text-lg md:px-10 md:text-2xl",
};

export default function Button({ to, href, size = "md", children, className = "", ...props }) {
  const classes = `${base} ${sizes[size]} ${className}`;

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