// src/components/layout/Navbar.jsx
import { useEffect, useState } from "react";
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

  useEffect(() => {
    if (!open) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    // h-0: the header takes no space, so it can never push or pull the page content
    <header className="sticky top-0 z-50 h-0 xl:-top-4">
      <nav className="absolute inset-x-0 top-4 mx-auto max-w-[1920px] px-6 sm:px-12 xl:top-8 xl:px-12 2xl:px-24">
        <div className="relative z-10 flex h-16 items-center justify-between gap-4 rounded-full bg-cream px-6 shadow-[0_16px_6px_rgba(0,0,0,0.03)] xl:h-[4.5rem] xl:gap-6 xl:px-8">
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
            type="button"
            className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-sand/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest xl:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            aria-controls="mobile-nav-menu"
          >
            {open ? <X className="size-7" /> : <Menu className="size-7" />}
          </button>
        </div>

        {/* Mobile dropdown with top-to-bottom sliding animation */}
        <div
          id="mobile-nav-menu"
          aria-hidden={!open}
          className={`mt-2 grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none xl:hidden ${
            open
              ? "grid-rows-[1fr] opacity-100"
              : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
        >
          <div className="overflow-hidden rounded-[2rem]">
            <ul
              className={`flex flex-col gap-2 rounded-[2rem] bg-cream p-4 text-lg shadow-lg transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
                open ? "translate-y-0" : "-translate-y-5"
              }`}
            >
              {links.map(({ label, to }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === "/"}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-full px-5 py-2 transition-colors ${
                        isActive
                          ? "bg-forest font-bold text-cream"
                          : "font-semibold hover:bg-sand/70"
                      }`
                    }
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}