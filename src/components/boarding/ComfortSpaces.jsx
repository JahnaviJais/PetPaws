import SectionIntro from "../ui/SectionIntro";
import comfortSpaces from "../../assets/boarding/comfort-spaces.png";

const features = [
  {
    title: "Comfortable Accommodation",
    text: "Welcoming spaces where pets can rest, relax, and settle into their temporary home.",
  },
  {
    title: "Clean & Hygienic Spaces",
    text: "Clean surroundings and regular hygiene routines help create a fresh and comfortable environment.",
  },
  {
    title: "Play & Activity Areas",
    text: "Dedicated spaces where pets can enjoy supervised movement, playtime, and moments of exploration.",
  },
  {
    title: "Feeding & Hydration",
    text: "Access to fresh drinking water and meals arranged according to the pet's agreed feeding routine.",
  },
  {
    title: "Caring Supervision",
    text: "Attentive care and supervision to help pets feel comfortable and supported throughout their stay.",
  },
  {
    title: "Relaxation & Rest Areas",
    text: "Peaceful spaces where pets can unwind, recharge, and enjoy some quiet time after activities.",
  },
];

export default function ComfortSpaces() {
  return (
    <section className="bg-cream px-5 py-10 sm:px-8 md:px-12 lg:px-[5%] lg:py-[4vw]">
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Comfort, care & playtime"
          title="More Than a Stay. A Whole Lot of Happiness."
          text="A happy stay is about more than just a comfortable place to sleep. It's about having the right space to relax, opportunities to play, and thoughtful care throughout the day. From cozy resting areas to fun-filled activities, we aim to make every moment of your pet's stay feel special."
          className="max-w-[1500px] gap-2 lg:gap-3"
        />

        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:mt-[2.5vw] lg:grid-cols-[0.9fr_1fr] lg:gap-[4vw]">
          {/* Photo with caption */}
          <div className="relative aspect-[1.15/1] overflow-hidden rounded-[2rem] lg:rounded-[min(3.5vw,64px)]">
            <img
              src={comfortSpaces}
              alt="Cozy boarding suites with soft bedding"
              loading="lazy"
              className="absolute inset-0 size-full object-cover"
            />
            <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-cream px-5 py-3 text-base font-extrabold leading-[1.3] lg:inset-x-[3%] lg:bottom-[4%] lg:rounded-[min(1.25vw,24px)] lg:px-[min(1.6vw,30px)] lg:py-[min(1vw,18px)] lg:text-fluid-card">
              Everything They Need to Feel at Home.
            </p>
          </div>

          {/* Features */}
          <ul className="grid grid-cols-1 gap-x-[min(3vw,56px)] gap-y-6 sm:grid-cols-2 lg:gap-y-[min(2.2vw,42px)]">
            {features.map(({ title, text }, i) => (
              <li key={title}>
                <span className="text-xs font-bold text-bark lg:text-sm">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-extrabold leading-[1.3] lg:text-fluid-card">
                  {title}
                </h3>
                <p className="mt-2 text-base leading-[1.5] text-forest/85 lg:text-[clamp(0.9rem,1vw,1.25rem)]">
                  {text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}