import { ArrowRight } from "lucide-react";

// Placeholder location (Chowk, Lucknow): replace with the clinic's real address later
const LOCATION = "Chowk, Lucknow, Uttar Pradesh, India";

const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14236.997053406416!2d80.89359228210215!3d26.863820569000477!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399bfde3dece3703%3A0x7af6def134fcf394!2sChowk%2C%20Lucknow%2C%20Uttar%20Pradesh%20226003!5e0!3m2!1sen!2sin!4v1797703792590!5m2!1sen!2sin";

const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  LOCATION,
)}`;

export default function FindUs() {
  return (
    <section className=" px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:pb-[min(5vw,95px)] lg:pt-[min(2.6vw,50px)]">
      <div className="mx-auto max-w-[1728px]">
        {/* Intro */}
        <p className="mb-3 text-base font-bold uppercase leading-[1.45] lg:mb-[min(0.78vw,15px)] lg:text-fluid-eyebrow">
          Find us here
        </p>
        <h2 className="mb-5 text-3xl font-extrabold leading-[1.12] md:text-4xl lg:mb-[min(1.35vw,26px)] lg:text-fluid-h2">
          Come Visit Our Pet Care Family.
        </h2>
        <p className="mb-2 text-xl font-bold leading-[1.45] md:text-2xl lg:text-fluid-title-sm">
          A Little Journey for You. A Lot of Care for Your Pet.
        </p>

        {/* Paragraph + button on one row */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
          <p className="max-w-[1280px] text-base leading-[1.45] md:text-lg lg:text-fluid-lead">
            We&rsquo;re easy to find and always happy to welcome another furry
            friend into the Pet Paws family.
          </p>

          <a
            href={DIRECTIONS_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex w-fit shrink-0 items-center gap-3 whitespace-nowrap rounded-full bg-forest px-6 py-3 text-lg font-bold leading-[1.45] text-cream transition-opacity hover:opacity-90 md:px-7 md:py-4 lg:px-[min(1.46vw,28px)] lg:py-[min(0.83vw,16px)] lg:text-fluid-lead"
          >
            Visit Pet Paws
            <ArrowRight className="size-5 md:size-6" />
          </a>
        </div>

        {/* Live Google Map */}
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-[2rem] sm:h-96 md:mt-10 md:rounded-[40px] lg:mt-[min(3vw,57px)] lg:h-[min(27vw,520px)]">
          <iframe
            title="Pet Paws Location"
            src={EMBED_URL}
            className="absolute inset-0 h-full w-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </div>
    </section>
  );
}
