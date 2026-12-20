import PreventiveCare from "../components/OurServices/PreventiveCare";
import VeterinaryApproach from "../components/OurServices/VeterinaryApproach";
import VeterinaryHero from "../components/OurServices/VeterinaryHero";
import VeterinaryServices from "../components/OurServices/VeterinaryServices";
import VisitProcess from "../components/OurServices/VisitProcess";
import FAQ from "../components/FAQ";
import ServicesCTA from "../components/OurServices/ServicesCTA";

import approachImage from "../assets/OurServices/veterinary-approach.png";

export default function Services() {
  return (
      <>
        <VeterinaryHero />
        <VeterinaryServices />
        <PreventiveCare />
        <VeterinaryApproach image={approachImage} />
        <VisitProcess />
        <FAQ />
        <ServicesCTA />
      </>
  );
}