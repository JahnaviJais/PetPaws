import { ArrowRight } from "lucide-react";
import dogImg from "../../assets/blog/dog.png";
import pawIcon from "../../assets/contact/paw-icon.png";

const AVMA_ARTICLE_URL =
  "https://www.avma.org/resources-tools/pet-owners/petcare";

const topicsInside = [
  {
    title: "Responsible Pet Ownership",
    description:
      "Understand your responsibilities and make informed decisions about your pet's everyday needs.",
  },
  {
    title: "Preventive Care & Health",
    description:
      "Learn about wellness examinations, vaccinations, common health concerns, and preventive care.",
  },
  {
    title: "Pet Safety & Protection",
    description:
      "Discover helpful information about household hazards, emergencies, food safety, and seasonal precautions.",
  },
  {
    title: "Healthy Everyday Living",
    description:
      "Explore guidance on nutrition, healthy weight, senior pet care, exercise, and well-being.",
  },
  {
    title: "Travel & Life Beyond Home",
    description:
      "Find useful information about travelling with pets and arranging care when you're away.",
  },
];

export default function EditorsPick() {
  return (
    <section
      id="editors-pick"
      className="scroll-mt-24 bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5vw,96px)]"
    >
      <div className="mx-auto grid max-w-[1728px] grid-cols-1 gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-[min(6vw,108px)]">
        {/* Left Column: Featured Article */}
        <div className="flex flex-col items-start">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest sm:text-sm lg:text-fluid-eyebrow">
            Editor&rsquo;s Pick
          </p>

          <h2 className="mt-3 max-w-[15em] text-balance text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-4 lg:text-fluid-h2">
            Trusted Pet Care Guidance for{" "}
            <span className="text-ochre">Every Loving Pet Parent.</span>
          </h2>

          <div className="mt-7 w-full overflow-hidden rounded-[2rem] bg-linen lg:mt-9 lg:rounded-[2.25rem]">
            <img
              src={dogImg}
              alt="A dog looking up at its owner"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <h3 className="mt-7 max-w-[18em] text-2xl font-extrabold leading-[1.2] text-forest sm:text-3xl lg:mt-8 lg:text-fluid-title">
            Pet Care: Essential Guidance for a{" "}
            <span className="text-ochre">Happy, Healthy Companion.</span>
          </h3>

          <p className="mt-4 max-w-[56ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-body">
            A comprehensive collection of pet-care information from the American
            Veterinary Medical Association, helping pet parents make informed
            decisions and become active participants in their pets&rsquo; health
            and well-being.
          </p>

          <a
            href={AVMA_ARTICLE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2.5 whitespace-nowrap rounded-full bg-ochre px-6 py-3 text-sm font-bold text-forest transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-7 sm:py-3.5 sm:text-base"
          >
            Read Full Article
            <ArrowRight className="size-4 sm:size-5" aria-hidden="true" />
          </a>
        </div>

        {/* Right Column: Intro + Explore What's Inside */}
        <div
          id="explore-inside"
          className="relative flex scroll-mt-24 flex-col lg:pt-8"
        >
          <p className="max-w-[58ch] text-sm leading-relaxed text-forest/85 sm:text-base lg:text-fluid-body">
            Taking care of a pet means understanding their needs at every stage
            of life. Explore trusted guidance from the American Veterinary
            Medical Association (AVMA) to learn more about responsible pet
            ownership, preventive healthcare, everyday safety, and keeping your
            furry companion healthy and happy.
          </p>

          <p className="mt-9 text-xs font-bold uppercase tracking-[0.14em] text-forest sm:mt-10 sm:text-sm">
            Explore What&rsquo;s Inside
          </p>

          <ul className="mt-3 divide-y divide-tan/80 border-t border-tan/80">
            {topicsInside.map((topic) => (
              <li key={topic.title} className="py-5 sm:py-6 lg:py-[min(1.65vw,30px)]">
                <h3 className="text-lg font-extrabold leading-snug text-forest sm:text-xl lg:text-fluid-card">
                  {topic.title}
                </h3>
                <p className="mt-1.5 max-w-[54ch] text-sm leading-relaxed text-forest/75 sm:text-base lg:text-fluid-small">
                  {topic.description}
                </p>
              </li>
            ))}
          </ul>

          {/* Subtle Decorative Paw Print */}
          <div className="mt-4 flex justify-end pr-6 sm:pr-12 lg:mt-6 lg:pr-16">
            <img
              src={pawIcon}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="pointer-events-none w-20 select-none opacity-65 sm:w-24 lg:w-28"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
