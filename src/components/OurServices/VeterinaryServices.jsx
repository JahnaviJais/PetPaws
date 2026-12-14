import SectionIntro from "../ui/SectionIntro";
import ServiceRow from "../ui/ServiceRow";

import healthCheckup from "../../assets/OurServices/health-checkup.png";
import vaccination from "../../assets/OurServices/vaccination.png";
import diagnosis from "../../assets/OurServices/diagnosis.png";
import dentalCare from "../../assets/OurServices/dental-care.png";
import nutrition from "../../assets/OurServices/nutrition.png";
import seniorCare from "../../assets/OurServices/senior-care.png";

const services = [
  {
    number: "01",
    title: "General Health Checkups",
    description:
      "Your pet's health deserves regular attention. Through comprehensive examinations, we help monitor their overall well-being, identify potential concerns early, and keep your furry companion feeling their best.",
    features: [
      "Routine Health Assessments",
      "Physical Health Monitoring",
      "Pet Health Consultations",
    ],
    image: healthCheckup,
    imageAlt: "Veterinarian examining a dog",
  },
  {
    number: "02",
    title: "Vaccination & Preventive Care",
    description:
      "Give your pet the protection they deserve. Our vaccination and preventive care programs help protect against common illnesses while keeping their health on track at every stage of life.",
    features: [
      "Vaccination Schedule",
      "Deworming & Prevention",
      "Parasite Protection",
    ],
    image: vaccination,
    imageAlt: "Veterinarian vaccinating a cat",
  },
  {
    number: "03",
    title: "Diagnosis & Treatment",
    description:
      "When your pet isn't feeling their best, we're here to help. Our veterinary team carefully evaluates health concerns and provides appropriate treatment to support a comfortable recovery.",
    features: [
      "Health Investigations",
      "Medical Evaluation",
      "Personalised Treatment",
    ],
    image: diagnosis,
    imageAlt: "Veterinarian examining a dog",
  },
  {
    number: "04",
    title: "Dental & Oral Care",
    description:
      "Healthy teeth make for happier pets. We provide professional dental care to maintain oral hygiene, address dental concerns, and help prevent problems that could affect your pet's overall health.",
    features: [
      "Dental Health Examination",
      "Teeth & Gum Assessment",
      "Oral Hygiene Guidance",
    ],
    image: dentalCare,
    imageAlt: "Veterinarian examining a dog's teeth",
  },
  {
    number: "05",
    title: "Nutrition & Dietary Guidance",
    description:
      "Every pet has different nutritional needs. We help you understand the right dietary choices, feeding routines, and nutritional requirements to support your companion's energy and long-term health.",
    features: [
      "Personalised Diet Plans",
      "Nutritional Recommendations",
      "Weight & Fitness Guidance",
    ],
    image: nutrition,
    imageAlt: "Cat eating healthy food",
  },
  {
    number: "06",
    title: "Senior Pet Care",
    description:
      "Older pets deserve a little extra love and attention. We focus on age-related health needs, regular monitoring, and comfortable care to help your beloved companion enjoy their golden years.",
    features: [
      "Senior Health Monitoring",
      "Age-Related Health Assessments",
      "Comfort & Wellness Support",
    ],
    image: seniorCare,
    imageAlt: "Senior golden retriever",
  },
];


export default function VeterinaryServices() {
    return (
        <section className="bg-cream py-8 sm:py-10 lg:py-10">

            {/* Section Introduction */}
            <div className="mx-auto mb-10 max-w-[1500px] px-4 sm:mb-14 sm:px-6 lg:mb-[4vw] lg:px-[5%]">
                <SectionIntro
                    eyebrow="Our Veterinary Services"
                    title={
                        <>
                        Complete Healthcare for{" "}
                        <span className="text-ochre">
                            Every Little Paw.
                        </span>
                        </>
                    }
                    text="From routine checkups to specialised medical attention, we provide thoughtful veterinary care to keep your furry companions healthy, happy, and thriving."
                    className="mx-auto max-w-3xl text-center"
                    eyebrowClassName="text-ochre"
                    textClassName="mx-auto"
                />
            </div>

            {/* Full-width Service Rows */}
            <div className="space-y-6 sm:space-y-8 lg:space-y-10">
                {services.map((service, index) => (
                    <ServiceRow
                        key={service.number}
                        {...service}
                        reverse={index % 2 !== 0}
                    />
                ))}
            </div>

        </section>
    );
}