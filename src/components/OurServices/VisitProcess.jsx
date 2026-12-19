import SectionIntro from "../ui/SectionIntro";
import VisitStep from "../ui/VisitStep";

import bookingImage from "../../assets/OurServices/visit-booking.png";
import consultationImage from "../../assets/OurServices/visit-consultation.png";
import assessmentImage from "../../assets/OurServices/visit-assessment.png";
import carePlanImage from "../../assets/OurServices/visit-care-plan.png";

const steps = [
  {
    number: "01",
    title: "Book an Appointment",
    description:
      "Schedule a convenient time for your pet's consultation.",
    image: bookingImage,
    imageAlt: "Pet parent booking a veterinary appointment",
  },
  {
    number: "02",
    title: "Share Your Concerns",
    description:
      "Tell our veterinary team about your pet's symptoms, health history, and specific needs.",
    image: consultationImage,
    imageAlt: "Pet parent discussing concerns with a veterinarian",
  },
  {
    number: "03",
    title: "Get a Health Assessment",
    description:
      "Your pet receives an appropriate examination and professional recommendations.",
    image: assessmentImage,
    imageAlt: "Veterinarian examining a pet",
  },
  {
    number: "04",
    title: "Follow the Care Plan",
    description:
      "Understand the recommended treatment, preventive measures, and follow-up requirements.",
    image: carePlanImage,
    imageAlt: "Veterinary care plan and checklist",
  },
];

export default function VisitProcess() {
  return (
    <section className="bg-cream px-4 pt-10 sm:px-6 sm:pt-12 lg:px-[5%] lg:pt-[4vw] pb-2 md:pb-4">

      {/* Section Introduction */}
      <SectionIntro
        eyebrow="YOUR VISIT, MADE SIMPLE"
        title={
          <>
            From First Visit to{" "}
            <span className="text-ochre">Thoughtful Care.</span>
          </>
        }
        text="We want every visit to feel simple and comfortable for both pets and their parents."
        className="mx-auto mb-8 max-w-3xl items-center text-center sm:mb-10 lg:mb-[3vw]"
        eyebrowClassName="text-ochre text-[10px] sm:text-xs"
        textClassName="max-w-2xl text-sm sm:text-base"
      />

      {/* Process Steps */}
      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-0">
        {steps.map((step, index) => (
          <VisitStep
            key={step.number}
            {...step}
            showArrow={index !== steps.length - 1}
          />
        ))}
      </div>

    </section>
  );
}