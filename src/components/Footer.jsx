import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
import logoLight from "../assets/logo-light.png";
import footerBlob from "../assets/footer-blob.png";

const columns = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Pet Care Blog", to: "/blog" },
      { label: "Our Services", to: "/services" },
      { label: "Our Story", to: "/about" },
    ],
  },
  {
    title: "Useful Links",
    links: [
      { label: "Home", to: "/" },
      { label: "Contact Us", to: "/contact" },
      { label: "Our Products", to: "/products" },
      { label: "Pet Grooming", to: "/grooming" },
      { label: "Pet Boarding", to: "/boarding" },
    ],
  },
];

const socials = [
  { label: "Facebook", href: "#", icon: FaFacebookF },
  { label: "Instagram", href: "#", icon: FaInstagram },
];

// Placeholder details: replace with the real ones
const store = {
  address: "42 Paw Street, Green Park, Springfield 123456",
  phone: "+1 (555) 123-4567",
  email: "hello@petpaws.com",
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest text-sand">
      
      <img
        src={footerBlob}
        alt=""
        className="pointer-events-none absolute left-[88%] top-[62%] w-[14%] max-w-[210px] sm:left-[85%] lg:left-[91.2%] lg:top-[67%] lg:w-[11%]"
      />

      <div className="relative z-10 mx-auto max-w-[1920px] px-6 pb-10 pt-14 sm:px-10 lg:pb-14 xl:px-24 xl:pb-16 xl:pt-[92px]">
        {/* Top: brand + link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 text-base lg:flex lg:justify-between lg:gap-8 lg:text-lg">
          {/* Brand */}
          <div className="col-span-2 pb-5 flex flex-col gap-5 lg:w-[349px]">
            <Link to="/" className="flex items-center gap-2">
              <img src={logoLight} alt="" className="h-6 w-auto" />
              <span className="text-2xl font-bold">Pet Paws</span>
            </Link>

            <p>Little Paws. Big Love. Better Care.</p>

            <ul className="flex items-center gap-4">
              {socials.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    target="_blank"
                    rel="noreferrer"
                    className="flex size-10 items-center justify-center rounded-full bg-sand text-forest transition-colors hover:bg-cream"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Link columns */}
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h3 className="mb-5 font-bold">{title}</h3>
              <ul className="flex flex-col gap-4">
                {links.map(({ label, to }) => (
                  <li key={label}>
                    <Link to={to} className="transition-colors hover:text-cream">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Store */}
          <div className="col-span-2 lg:col-span-1">
            <h3 className="mb-5 font-bold">Store</h3>
            <div className="flex flex-col gap-5 font-semibold">
              <p className="max-w-[220px]">{store.address}</p>
              <div className="flex flex-col gap-1">
                <a
                  href={`tel:${store.phone.replace(/[^+\d]/g, "")}`}
                  className="transition-colors hover:text-cream"
                >
                  {store.phone}
                </a>
                <a
                  href={`mailto:${store.email}`}
                  className="transition-colors hover:text-cream"
                >
                  {store.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom: copyright, centered */}
        <p className="mt-14 text-center text-base lg:mt-28 lg:text-lg">
          © Copyright Pet Paws {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}