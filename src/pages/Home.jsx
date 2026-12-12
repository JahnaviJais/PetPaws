import Hero from "../components/home/Hero";
import Services from "../components/home/Services";
import WhyChooseUs from "../components/home/WhyChooseUs";
import PetCareTips from "../components/home/PetCareTips";
import ContactInfo from "../components/home/ContactInfo";
import PopularProducts from "../components/home/PopularProducts";
import Testimonials from "../components/home/Testimonials";

export default function Home() {
  return (
    <>
      <Hero />
      <Services/>
      <WhyChooseUs />
      <PopularProducts/>
      <Testimonials />
      <PetCareTips />
      <ContactInfo />
    </>
  );
}