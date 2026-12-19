import PreventiveCare from "../components/OurServices/PreventiveCare";
import VeterinaryApproach from "../components/OurServices/VeterinaryApproach";
import VeterinaryHero from "../components/OurServices/VeterinaryHero";
import VeterinaryServices from "../components/OurServices/VeterinaryServices";

import approachImage from "../assets/OurServices/veterinary-approach.png";
import VisitProcess from "../components/OurServices/VisitProcess";

export default function Services() {
  return (
      <>
        <VeterinaryHero />
        <VeterinaryServices />
        <PreventiveCare />
        <VeterinaryApproach image={approachImage} />
        <VisitProcess />
      </>
  );
}