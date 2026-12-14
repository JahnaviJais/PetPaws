import AboutHero from "../components/AboutUs/AboutHero";
import AboutStory from "../components/AboutUs/AboutStory";
import ChoosingUs from "../components/AboutUs/ChoosingUs";
import ClinicGallery from "../components/AboutUs/ClinicGallery";
import Journey from "../components/AboutUs/Journey";
import OurPurpose from "../components/AboutUs/OurPurpose";
import CTA from "../components/ui/CTA";

import AboutCTACat from "../assets/AboutUs/AboutCTACat.png";

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Journey />
      <OurPurpose />
      <ChoosingUs />
      <ClinicGallery />
      <CTA
        title="Come Visit Us. We'd Love to Meet Your Pet!"
        description="Discover a welcoming space where your furry companion's comfort and care come first. We'd be happy to welcome you and your little friend."
        buttonText="Connect With Us"
        buttonTo="/contact"
        image={AboutCTACat}
        imageAlt="A cute cat"
      />
    </>
  );
}