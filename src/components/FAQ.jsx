import { useState } from "react";
import { ChevronDown } from "lucide-react";

const defaultFaqs = [
  {
    question: "How often should my pet have a health checkup?",
    answer:
      "The frequency depends on your pet's age, health, and individual needs. Your veterinarian can recommend an appropriate checkup schedule.",
  },
  {
    question: "Does my pet need vaccinations?",
    answer:
      "Vaccination requirements vary depending on your pet's age, lifestyle, and health history. Consult your veterinarian for a suitable vaccination schedule.",
  },
  {
    question: "What should I bring to my pet's first appointment?",
    answer:
      "Bring any previous medical records, vaccination details, medication information, and notes about your pet's health concerns.",
  },
  {
    question: "Do I need to book an appointment before visiting?",
    answer:
      "We recommend booking an appointment in advance to help arrange a convenient consultation time.",
  },
  {
    question: "Can I bring my pet for a routine health checkup?",
    answer:
      "Yes, routine health checkups are an important part of preventive pet care.",
  },
];

export default function FAQ({ faqs = defaultFaqs }) {
  // Figma shows every answer open, so start with all indexes open.
  // Use useState([]) to start collapsed, or useState([0]) to open only the first.
  const [openItems, setOpenItems] = useState(() => faqs.map((_, i) => i));

  const toggle = (i) =>
    setOpenItems((items) =>
      items.includes(i) ? items.filter((n) => n !== i) : [...items, i]
    );

  return (
    <section className="bg-cream px-4 pb-14 pt-12 sm:px-8 md:pt-14 lg:px-[min(5vw,96px)] lg:pb-[min(4.7vw,90px)] lg:pt-[min(3.75vw,72px)]">
      <div className="mx-auto max-w-[1728px]">
        {/* Intro (centered) */}
        <div className="flex flex-col items-center gap-3 text-center md:gap-5 lg:gap-[min(1vw,19px)]">
          <p className="text-base font-bold uppercase leading-[1.45] tracking-[2px] text-bark lg:text-fluid-eyebrow">
            Have questions?
          </p>
          <h2 className="text-3xl font-extrabold leading-[1.12] md:text-4xl lg:text-fluid-h2-sm">
            Everything You Need to Know Before Your Visit.
          </h2>
        </div>

        {/* Accordion */}
        <div className="mt-8 flex flex-col gap-3 md:mt-10 md:gap-4 lg:mt-[min(3.2vw,62px)] lg:gap-[min(0.94vw,18px)]">
          {faqs.map(({ question, answer }, i) => {
            const isOpen = openItems.includes(i);
            const panelId = `faq-panel-${i}`;

            return (
              <div key={question} className="border border-line bg-white">
                <h3>
                  <button
                    type="button"
                    onClick={() => toggle(i)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className={`flex w-full items-start justify-between gap-4 px-5 pt-5 text-left md:px-9 lg:px-[min(1.9vw,36px)] lg:pt-[min(1.1vw,21px)] ${
                      isOpen ? "pb-2" : "pb-5"
                    }`}
                  >
                    <span className="text-lg font-extrabold leading-[1.45] md:text-xl lg:text-fluid-q">
                      {question}
                    </span>
                    <ChevronDown
                      className={`mt-1.5 size-5 shrink-0 transition-transform duration-300 md:mt-2 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-5 text-base leading-[1.35] md:px-9 md:pb-6 md:pr-16 md:text-lg lg:px-[min(1.9vw,36px)] lg:pb-[min(1.9vw,36px)] lg:text-fluid-body">
                      {answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}