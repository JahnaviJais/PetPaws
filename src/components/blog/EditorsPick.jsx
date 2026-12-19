import { ArrowRight } from "lucide-react";
import dogImg from "../../assets/blog/dog.png";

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
      className="scroll-mt-24 bg-cream px-4 pb-8 pt-12 sm:px-8 sm:pb-10 md:pt-16 lg:px-[min(5vw,96px)] lg:pb-[min(3vw,52px)] lg:pt-[min(4.5vw,84px)]"
    >
      <div className="mx-auto grid max-w-[1728px] grid-cols-1 gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:items-stretch lg:gap-[min(6vw,108px)]">
        {/* Left Column: Featured Article */}
        <div className="flex flex-col items-start">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-forest sm:text-sm">
            Editor&rsquo;s Pick
          </p>

          <h2 className="mt-3 max-w-[11.5em] text-3xl font-extrabold leading-[1.08] text-forest sm:text-4xl lg:mt-4 lg:text-[clamp(2.35rem,3.1vw,3.75rem)]">
            Trusted Pet Care Guidance for{" "}
            <span className="text-ochre">Every Loving Pet Parent.</span>
          </h2>

          <div className="mt-6 w-full overflow-hidden rounded-[2rem] bg-linen lg:mt-8 lg:rounded-[2.5rem]">
            <img
              src={dogImg}
              alt="A dog looking up at its owner"
              loading="lazy"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>

          <h3 className="mt-6 max-w-[14em] text-2xl font-extrabold leading-[1.15] text-forest sm:text-3xl lg:mt-8 lg:text-[clamp(1.65rem,2.2vw,2.65rem)]">
            Pet Care: Essential Guidance for a{" "}
            <span className="text-ochre">Happy, Healthy Companion.</span>
          </h3>

          <p className="mt-4 max-w-[52ch] text-sm leading-relaxed text-forest/90 sm:text-base lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
            A comprehensive collection of pet-care information from the American
            Veterinary Medical Association, helping pet parents make informed
            decisions and become active participants in their pets&rsquo; health
            and well-being.
          </p>

          <a
            href={AVMA_ARTICLE_URL}
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-ochre px-6 py-3 text-sm font-bold text-forest transition-colors hover:bg-[#b87f28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:mt-8"
          >
            Read Full Article
            <ArrowRight className="size-4" aria-hidden="true" />
          </a>
        </div>

        {/* Right Column: Intro + Explore What's Inside */}
        <div
          id="explore-inside"
          className="relative flex scroll-mt-24 flex-col lg:pt-8"
        >
          <p className="text-sm leading-relaxed text-forest/90 sm:text-base lg:text-[clamp(1rem,1.15vw,1.35rem)] lg:leading-[1.55]">
            Taking care of a pet means understanding their needs at every stage
            of life. Explore trusted guidance from the American Veterinary
            Medical Association (AVMA) to learn more about responsible pet
            ownership, preventive healthcare, everyday safety, and keeping your
            furry companion healthy and happy.
          </p>

          <p className="mt-9 text-xs font-extrabold uppercase tracking-[0.12em] text-forest sm:mt-10 sm:text-sm">
            Explore What&rsquo;s Inside
          </p>

          <ul className="mt-3 flex flex-1 flex-col divide-y divide-forest/55 border-t border-forest/55">
            {topicsInside.map((topic) => (
              <li
                key={topic.title}
                className="flex flex-1 flex-col justify-center py-5 last:pb-0 sm:py-6"
              >
                <h3 className="text-lg font-extrabold leading-snug text-forest sm:text-xl lg:text-[clamp(1.2rem,1.45vw,1.7rem)]">
                  {topic.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-forest/85 sm:text-base lg:text-[clamp(0.95rem,1.02vw,1.18rem)]">
                  {topic.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
