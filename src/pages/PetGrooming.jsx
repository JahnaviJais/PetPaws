import GroomingHero from "../components/grooming/GroomingHero";
import GroomingServices from "../components/grooming/GroomingServices";
import GroomingCTA from "../components/grooming/GroomingCTA";
import WhyGroomingMatters from "../components/grooming/WhyGroomingMatters";
import GroomingApproach from "../components/grooming/GroomingApproach";
import GroomingProcess from "../components/grooming/GroomingProcess";
import FAQ from "../components/FAQ";

export default function PetGrooming() {
  return (
    <>
      <GroomingHero />
      <GroomingServices />
      <GroomingCTA />
      <WhyGroomingMatters />
      <GroomingApproach />
      <GroomingProcess />
      <FAQ />
    </>
  );
}