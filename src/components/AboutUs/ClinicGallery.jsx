import SectionIntro from "../ui/SectionIntro";
import ClinicFeatureCard from "../ui/ClinicFeatureCard";

// Clinic Images
import consultationImage from "../../assets/AboutUs/consultation.png";
import groomingImage from "../../assets/AboutUs/grooming-area.png";
import boardingImage from "../../assets/AboutUs/boarding-area.png";
import playImage from "../../assets/AboutUs/play-area.png";

// Clinic Areas
const clinicAreas = [
  {
    number: "01",
    title: "Consultation & Examination",
    description:
      "Personalized attention and professional veterinary care to understand your pet's health needs and keep them feeling their best.",
    image: consultationImage,
  },
  {
    number: "02",
    title: "Grooming Area",
    description:
      "A dedicated space for bathing, brushing, and grooming sessions to help your furry companions look fresh and feel comfortable.",
    image: groomingImage,
  },
  {
    number: "03",
    title: "Boarding & Rest Area",
    description:
      "A comfortable place where pets can relax, rest, and receive attentive care while their parents are away.",
    image: boardingImage,
  },
  {
    number: "04",
    title: "Play & Activity Area",
    description:
      "A fun and engaging space where pets can enjoy playtime, movement, and activities that keep them active.",
    image: playImage,
  },
];

export default function ClinicGallery() {
  return (
    <section className="bg-sand px-5 py-10 sm:px-8 sm:py-12 md:px-12 lg:px-[5%] lg:py-[4vw]">

      <div className="mx-auto max-w-[1800px]">

        {/* Section Introduction */}
        <SectionIntro
          eyebrow="Inside Our Clinic"
          title="A Comfortable Place for Every Little Paw."
          text="We believe a positive pet care experience begins with the right environment. Our clinic is designed to make every visit comfortable, welcoming, and stress-free for pets and their parents."
          className="max-w-[1200px] gap-2 lg:gap-3 text-forest"
        />

        {/* Clinic Feature Cards */}
        <div className="mt-7 grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:mt-[2vw] lg:grid-cols-4 lg:gap-[1.2vw]">

          {clinicAreas.map((area) => (
            <ClinicFeatureCard
              key={area.number}
              {...area}
            />
          ))}

        </div>

      </div>
    </section>
  );
}