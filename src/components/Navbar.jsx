import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const links = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Pet Grooming", to: "/grooming" },
  { label: "Pet Boarding", to: "/boarding" },
  { label: "Pet Care Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

const linkClass = ({ isActive }) =>
  [
    "whitespace-nowrap rounded-full px-3 py-1.5 transition-colors",
    isActive ? "bg-forest font-bold text-cream" : "font-semibold hover:bg-sand",
  ].join(" ");

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-8 xl:px-12 2xl:px-24 xl:pt-8">
      <nav className="mx-auto max-w-[1728px] rounded-[2rem] bg-cream shadow-[0_16px_6px_rgba(0,0,0,0.03)] xl:rounded-full">
        <div className="flex items-center justify-between gap-4 px-6 py-4 xl:gap-6 xl:px-8 xl:py-4">
          {/* Logo: never shrinks or wraps */}
          <NavLink to="/" className="flex shrink-0 items-center gap-2">
            <img src={logo} alt="" className="h-6 w-auto shrink-0" />
            <span className="whitespace-nowrap text-xl font-bold 2xl:text-2xl">
              Pet Paws
            </span>
          </NavLink>

          {/* Desktop links: take the remaining space, centered */}
          <ul className="hidden min-w-0 flex-1 items-center justify-end gap-1 text-base xl:flex 2xl:gap-3 2xl:text-xl">
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink to={to} end={to === "/"} className={linkClass}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Mobile toggle */}
          <button
            className="shrink-0 xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <ul className="flex flex-col gap-2 border-t border-sand px-6 pb-6 pt-4 text-lg xl:hidden">
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-5 py-2 ${
                      isActive
                        ? "bg-forest font-bold text-cream"
                        : "font-semibold"
                    }`
                  }
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
