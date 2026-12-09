// src/components/layout/Navbar.jsx
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import logo from "../assets/logo.png";

const links = [
  { label: "Home", to: "/" },
  { label: "Our Products", to: "/products" },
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
    // h-0: the header takes no space, so it can never push or pull the page content
    <header className="sticky top-0 z-50 h-0 xl:-top-4">
      <nav className="absolute inset-x-0 top-4 mx-auto max-w-[1920px] px-6 sm:px-12 xl:top-8 xl:px-12 2xl:px-24">
        <div className="flex h-16 items-center justify-between gap-4 rounded-full bg-cream px-6 shadow-[0_16px_6px_rgba(0,0,0,0.03)] xl:h-[4.5rem] xl:gap-6 xl:px-8">
          {/* Logo */}
          <NavLink to="/" className="flex shrink-0 items-center gap-2">
            <img src={logo} alt="" className="h-6 w-auto shrink-0" />
            <span className="whitespace-nowrap text-xl font-bold 2xl:text-2xl">
              Pet Paws
            </span>
          </NavLink>

          {/* Desktop links */}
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

        {/* Mobile dropdown */}
        {open && (
          <ul className="mt-2 flex flex-col gap-2 rounded-[2rem] bg-cream p-4 text-lg shadow-lg xl:hidden">
            {links.map(({ label, to }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-full px-5 py-2 ${
                      isActive ? "bg-forest font-bold text-cream" : "font-semibold"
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