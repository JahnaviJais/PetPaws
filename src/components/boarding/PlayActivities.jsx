import SectionIntro from "../ui/SectionIntro";
import PromiseItem from "../ui/PromiseItem";
import playActivities from "../../assets/boarding/play-activities.png";

const activities = [
  {
    title: "Playtime & Fetch",
    description: "Fun moments with favourite toys and games to keep tails wagging.",
  },
  {
    title: "Outdoor Walks",
    description: "Enjoy supervised walks and opportunities to explore their surroundings.",
  },
  {
    title: "Interactive Play",
    description: "Engaging toys and simple activities that encourage curiosity and stimulation.",
  },
  {
    title: "Social Play",
    description: "Opportunities for friendly interaction with other suitable pets under supervision.",
  },
  {
    title: "Relaxation Time",
    description: "Quiet moments to rest and recharge between activities.",
  },
  {
    title: "Bonding & Attention",
    description: "Gentle interaction and individual attention to help pets feel at ease.",
  },
];

export default function PlayActivities() {
  return (
    <section className="bg-cream px-5 pb-10 pt-4 sm:px-8 md:px-12 lg:px-[5%] lg:pb-[4vw] lg:pt-[1vw]">
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Let the fun begin"
          title="Little Moments. Big Happy Tails."
          text="Every day brings an opportunity for something fun! We believe pets should have time to play, explore, and enjoy activities that keep them engaged. Activities can be adjusted according to their age, energy level, temperament, and comfort."
          className="max-w-[1500px] gap-2 lg:gap-3"
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-[2.5vw] lg:grid-cols-[1.35fr_1fr] lg:gap-[4vw]">
          <div className="border-b border-line">
            {activities.map((item, i) => (
              <PromiseItem
                key={item.title}
                number={String(i + 1).padStart(2, "0")}
                {...item}
              />
            ))}
          </div>

          <img
            src={playActivities}
            alt="Pets playing together in a bright indoor play area"
            loading="lazy"
            className="aspect-[1.25/1] w-full rounded-[1.5rem] object-cover lg:rounded-[min(2vw,38px)]"
          />
        </div>
      </div>
    </section>
  );
}