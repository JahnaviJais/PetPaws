import ContactHero from "../components/contact/ContactHero";
import ContactMethods from "../components/contact/ContactMethods";
import ContactForm from "../components/contact/ContactForm";
import BusinessHours from "../components/contact/BusinessHours";

import FAQ from "../components/FAQ";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <BusinessHours />
     
      <FAQ />
    </>
  );
}