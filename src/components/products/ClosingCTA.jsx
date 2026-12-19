import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function ClosingCTA() {
  return (
    <section className="relative overflow-hidden bg-cream px-4 py-16 sm:px-8 md:py-20 lg:px-[min(5vw,96px)] lg:py-[min(6.5vw,124px)]">
      {/* Decorative Bottom-Left Concentric Arcs matching Figma */}
      <svg
        aria-hidden="true"
        viewBox="0 0 260 260"
        fill="none"
        className="pointer-events-none absolute -bottom-2 -left-2 h-36 w-36 sm:h-48 sm:w-48 lg:h-64 lg:w-64"
      >
        <path
          d="M0 30C127.025 30 230 132.975 230 260"
          stroke="#EDD8B1"
          strokeWidth="30"
        />
        <path
          d="M0 92C92.784 92 168 167.216 168 260"
          stroke="#DCE6DA"
          strokeWidth="32"
        />
        <circle cx="0" cy="260" r="106" fill="#CC9033" />
      </svg>

      {/* Decorative Top-Right Concentric Arcs matching Figma */}
      <svg
        aria-hidden="true"
        viewBox="0 0 240 240"
        fill="none"
        className="pointer-events-none absolute -right-2 -top-2 h-32 w-32 sm:h-44 sm:w-44 lg:h-60 lg:w-60"
      >
        <path
          d="M240 205C126.782 205 35 113.218 35 0"
          stroke="#DCE6DA"
          strokeWidth="26"
        />
        <path
          d="M240 135C165.442 135 105 74.558 105 0"
          stroke="#E4BD72"
          strokeWidth="26"
        />
      </svg>

      {/* Subtle Decorative Dots matching Figma */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-[22%] top-[18%] hidden size-2.5 rounded-full bg-[#A9B996] md:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[22%] right-[22%] hidden size-3.5 rounded-full bg-ochre md:block"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[30%] right-[19%] hidden size-2 rounded-full bg-[#E4BD72] md:block"
      />

      {/* Centered Content */}
      <div className="relative z-10 mx-auto flex max-w-[820px] flex-col items-center text-center">
        <h2 className="text-3xl font-extrabold leading-[1.15] text-forest sm:text-4xl lg:text-fluid-h2">
          <span className="block">Little Things Matter.</span>
          <span className="block">Every Paw Deserves the Best.</span>
        </h2>

        <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-forest/75 sm:text-base lg:mt-5 lg:text-fluid-body">
          Because caring for your pet is made up of countless little moments.
          We&rsquo;re here to help you discover the essentials that make each
          one more special.
        </p>

        <div className="mt-7 lg:mt-9">
          <Button href="#shop-by-category" size="sm">
            Explore Our Collection
            <ArrowRight className="size-4 max-[370px]:size-3" />
          </Button>
        </div>
      </div>
    </section>
  );
}
