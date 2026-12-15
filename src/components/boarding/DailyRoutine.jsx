import SectionIntro from "../ui/SectionIntro";
import RoutineStep from "../ui/RoutineStep";

const steps = [
  {
    time: "Morning",
    title: "A Fresh Start",
    text: "Begin the day with a gentle welcome, fresh water, breakfast, and some movement.",
  },
  {
    time: "Midday",
    title: "Play & Explore",
    text: "Enjoy supervised activities, interactive play, and opportunities to explore.",
  },
  {
    time: "Afternoon",
    title: "Rest & Recharge",
    text: "Take a break in a comfortable resting space with time to relax.",
  },
  {
    time: "Evening",
    title: "More Love & Attention",
    text: "Enjoy evening care, feeding according to routine, and some relaxing time before bedtime.",
  },
];

export default function DailyRoutine() {
  return (
    <section className="bg-forest px-5 py-12 text-cream sm:px-8 md:px-12 lg:px-[5%] lg:py-[4.5vw]">
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Their day, filled with care"
          eyebrowClassName="text-sand"
          title="A Little Routine. A Lot of Happiness."
          text="We understand that pets feel most comfortable when their daily routines are familiar. Their day can include a balanced mix of meals, activities, rest, and personal attention, based on their individual needs."
          className="max-w-[1500px] gap-2 lg:gap-3"
        />

        <ul className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:mt-[3.5vw] lg:grid-cols-4 lg:gap-x-[1.5vw]">
          {steps.map((step) => (
            <RoutineStep key={step.time} {...step} />
          ))}
        </ul>
      </div>
    </section>
  );
}