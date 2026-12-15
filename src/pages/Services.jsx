import PreventiveCare from "../components/OurServices/PreventiveCare";
import VeterinaryHero from "../components/OurServices/VeterinaryHero";
import VeterinaryServices from "../components/OurServices/VeterinaryServices";

export default function Services() {
  return (
      <>
        <VeterinaryHero />
        <VeterinaryServices />
        <PreventiveCare />
      </>
  );
}