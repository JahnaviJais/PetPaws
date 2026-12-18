import SectionIntro from "../ui/SectionIntro";
import CareBenefit from "../ui/CareBenefit";

import preventivePets from "../../assets/OurServices/preventive-care-pets.png";

const benefits = [
  {
    number: "01",
    title: "Early Detection",
    description:
      "Identify potential health concerns through regular examination.",
    align: "right",
    position: "left",
  },
  {
    number: "02",
    title: "Preventive Protection",
    description:
      "Stay informed about vaccinations and preventive care.",
    align: "right",
    position: "left",
  },
  {
    number: "03",
    title: "Healthy Development",
    description:
      "Monitor your pet's growth and changing health requirements.",
    align: "left",
    position: "right",
  },
  {
    number: "04",
    title: "Peace of Mind",
    description:
      "Get professional guidance to make decisions about your pet's health.",
    align: "left",
    position: "right",
  },
];

export default function PreventiveCare() {
  return (
    <section className="overflow-hidden bg-cream px-4 py-6 sm:px-6 sm:py-6 lg:px-[5%] lg:py-6">

      <div className="mx-auto max-w-[1500px]">

        {/* Section Introduction */}
        <SectionIntro
          eyebrow="Preventive Care"
          title={
            <>
              A Little Care Today Makes a{" "}
              <span className="text-ochre">
                Big Difference Tomorrow.
              </span>
            </>
          }
          text="Regular veterinary checkups play an important role in keeping your pet healthy. They help monitor changes in their condition, identify potential concerns early, and ensure their healthcare needs are addressed."
          className="mx-auto mb-6 max-w-4xl text-center sm:mb-8 md:mb-5 lg:mb-[3vw]"
          eyebrowClassName="text-ochre"
          textClassName="mx-auto max-w-3xl"
        />
              
        {/* Benefits and Central Image */}
        <div className="grid grid-cols-2 items-start md:items-center gap-x-5 gap-y-8 lg:grid-cols-[1fr_minmax(420px,1.4fr)_1fr] lg:gap-x-[2%] lg:gap-y-0
        md:grid-cols-[1fr_minmax(220px,0.95fr)_1fr]
        md:gap-x-2 md:gap-y-0">

        {/* Central Pets Image */}
        <div className="col-span-2 row-start-1 flex justify-center
            md:col-span-1 md:col-start-2 md:row-span-2">

            <img
            src={preventivePets}
            alt="A dog, cat and small pets together for preventive veterinary care"
            loading="lazy"
            className="w-full max-w-[420px] object-contain
                md:max-w-[300px]
                lg:max-w-[620px] lg:scale-[1.08]"
            />
        </div>

        {/* Left Top - 01 */}
        <div className="col-start-1 row-start-2 md:row-start-1 md:pr-1 lg:pr-2">
            <CareBenefit {...benefits[0]} />
        </div>

        {/* Right Top - 03 */}
        <div className="col-start-2 row-start-2 md:col-start-3 md:row-start-1 md:pl-1 lg:pl-2">
            <CareBenefit {...benefits[2]} />
        </div>

        {/* Left Bottom - 02 */}
        <div className="col-start-1 row-start-3 md:row-start-2 md:pr-1 lg:pr-2">
            <CareBenefit {...benefits[1]} />
        </div>

        {/* Right Bottom - 04 */}
        <div className="col-start-2 row-start-3 md:col-start-3 md:row-start-2 md:pl-1 lg:pl-2">
            <CareBenefit {...benefits[3]} />
        </div>

        </div>
      </div>
    </section>
  );
}