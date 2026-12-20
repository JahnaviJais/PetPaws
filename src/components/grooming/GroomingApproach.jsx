import { ArrowRight, PawPrint } from "lucide-react";
import Button from "../ui/Button";
import SectionIntro from "../ui/SectionIntro";
import groomingAreaImg from "../../assets/grooming/grooming-area.png";

const philosophyItems = [
  {
    number: "01",
    title: "Understanding Every Pet",
    description:
      "Every pet has a unique personality, coat type, and grooming requirement. We take time to understand their individual needs, preferences, and comfort levels before starting any grooming session.",
  },
  {
    number: "02",
    title: "Gentle Handling & Patience",
    description:
      "We understand that not every pet feels comfortable with grooming right away. That's why we focus on calm handling, patience, and a gentle approach to help your furry companion feel safe and relaxed.",
  },
  {
    number: "03",
    title: "Personalized Grooming Care",
    description:
      "From breed-specific haircuts to individual coat care, we tailor our grooming services according to your pet's coat condition, lifestyle, and specific requirements.",
  },
  {
    number: "04",
    title: "Attention to Every Detail",
    description:
      "We believe the little things make a big difference. From clean paws and neatly trimmed nails to a fresh coat and proper hygiene, we pay attention to every detail to keep your pet looking and feeling their best.",
  },
];

export default function GroomingApproach() {
  return (
    <section className="bg-cream px-4 py-14 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(5vw,96px)]">
      <div className="mx-auto max-w-[1728px]">
        <SectionIntro
          eyebrow="Care With Compassion"
          eyebrowClassName="text-bark"
          title="Gentle Care. Thoughtful Attention. Happy Paws."
          text="We believe grooming should be more than just keeping pets clean and looking good. It's about understanding their individual needs, making them feel comfortable, and ensuring every grooming session is a positive experience. Our approach combines gentle handling, thoughtful care, and attention to every little detail."
        />

        {/* Photo + Philosophy Split */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:mt-[min(3.6vw,64px)] lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch lg:gap-[min(4.5vw,80px)]">
          {/* Left Photo */}
          <div className="overflow-hidden rounded-[1.75rem] bg-linen lg:rounded-[2rem]">
            <img
              src={groomingAreaImg}
              alt="A pet groomer gently bathing a dog in a warm sunlit grooming room"
              loading="lazy"
              className="aspect-[4/3] w-full object-cover lg:h-full lg:aspect-auto"
            />
          </div>

          {/* Right Philosophy List */}
          <div className="flex flex-col justify-center">
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.12em] text-bark sm:text-sm lg:mb-6">
              Our Grooming Philosophy
            </p>

            <ol className="flex flex-col gap-6 lg:gap-7">
              {philosophyItems.map((item) => (
                <li
                  key={item.number}
                  className="grid grid-cols-[36px_1fr] gap-3.5 sm:grid-cols-[44px_1fr] sm:gap-4"
                >
                  <span className="pt-0.5 text-sm font-extrabold tracking-wider text-ochre tabular-nums sm:text-base lg:text-lg">
                    {item.number}
                  </span>
                  <div>
                    <h3 className="text-lg font-extrabold leading-snug text-forest lg:text-fluid-card">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-small">
                      {item.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Full-Width Closing Statement Bar in Warm Sand */}
        <div className="mt-10 flex flex-col gap-5 rounded-2xl bg-sand px-6 py-5 sm:px-8 sm:py-6 md:flex-row md:items-center md:justify-between md:gap-8 lg:mt-12 lg:rounded-[1.5rem] lg:px-10 lg:py-7">
          <div className="flex items-start gap-4 sm:items-center sm:gap-6">
            <div className="flex shrink-0 items-center justify-center pt-0.5 sm:border-r sm:border-tan/70 sm:py-2 sm:pr-6">
              <PawPrint
                className="size-8 text-forest sm:size-10"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0">
              <h3 className="text-lg font-extrabold leading-snug text-forest sm:text-xl lg:text-fluid-card">
                Because Happy Grooming Starts with Feeling Safe.
              </h3>
              <p className="mt-1.5 max-w-[60ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-small">
                Your pet&rsquo;s comfort will always be at the heart of
                everything we do. We want every little paw to leave feeling
                fresh, relaxed, and loved.
              </p>
            </div>
          </div>

          <Button
            to="/contact"
            size="sm"
            className="w-fit shrink-0 self-start md:self-center"
          >
            Experience Our Grooming Care
            <ArrowRight className="size-4 max-[370px]:size-3" />
          </Button>
        </div>
      </div>
    </section>
  );
}
