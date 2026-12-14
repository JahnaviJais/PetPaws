import ContactHero from "../components/contact/ContactHero";
import ContactMethods from "../components/contact/ContactMethods";
import ContactForm from "../components/contact/ContactForm";
import BusinessHours from "../components/contact/BusinessHours";

import FAQ from "../components/FAQ";
import FindUs from "../components/contact/FindUs";

export default function Contact() {
  return (
    <>
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <FindUs/>
      <BusinessHours />
      <FAQ />
    </>
  );
}