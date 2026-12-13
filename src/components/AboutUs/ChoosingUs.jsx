import { PawPrint } from "lucide-react";
import PromiseItem from "../ui/PromiseItem";

const promises = [
  {
    number: "01",
    title: "Thoughtful Choices",
    description:
      "Products selected with pets' everyday needs in mind.",
  },
  {
    number: "02",
    title: "A Better Experience",
    description:
      "A simple and enjoyable shopping journey.",
  },
  {
    number: "03",
    title: "Pet-First Thinking",
    description:
      "Keeping the happiness and comfort of pets at the centre.",
  },
  {
    number: "04",
    title: "Growing Together",
    description:
      "Continuously improving to serve pet parents better.",
  },
];

export default function ChoosingUs() {
  return (
    <section className="bg-cream px-5 pt-8 pb-10 sm:px-8 sm:pt-9 sm:pb-10 md:px-12 md:pt-10 md:pb-10 lg:px-[5%] lg:pt-[3vw] lg:pb-[5vw]">

      <div className="mx-auto grid max-w-[1800px] grid-cols-1 gap-5 md:gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-[8%]">

        {/* Left Content */}
        <div className="relative flex flex-col items-start">

          <span className="mb-4 text-xs font-bold uppercase tracking-[0.12em] text-bark lg:mb-5 lg:text-sm">
            Why Pet Parents Choose Us
          </span>

          <h2 className="text-3xl font-extrabold leading-[1.08] sm:text-4xl lg:max-w-[550px] lg:text-fluid-h2">
            Because Your Pets Deserve Nothing but{" "}
            <span className="text-ochre">the Best.</span>
          </h2>

          <p className="mt-5 text-sm leading-[1.6] text-forest/80 sm:text-base lg:mt-6 lg:max-w-[440px] lg:text-fluid-small">
            We know your furry companions are more than just pets, they're
            family. That's why we believe choosing the right products for
            them matters.
          </p>

          {/* Decorative Paw Prints */}
          <PawPrint className="absolute bottom-0 right-[12%] size-9 rotate-[-20deg] text-sand sm:right-[18%] sm:size-10 lg:right-[5%] lg:size-11" />

          <PawPrint className="absolute -bottom-6 right-[28%] size-8 rotate-[15deg] text-sand sm:right-[32%] lg:right-[23%] lg:size-9" />

        </div>

        {/* Right Content */}
        <div className="flex flex-col">

          <h3 className="mb-4 text-xl font-extrabold leading-[1.3] sm:text-2xl lg:mb-5 lg:text-fluid-title">
            Our Promise to Every Pet Parent
          </h3>

          {/* Promise List */}
          <div className="border-b border-line">
            {promises.map((promise) => (
              <PromiseItem
                key={promise.number}
                {...promise}
              />
            ))}
          </div>

        </div>

      </div>

    </section>
  );
}