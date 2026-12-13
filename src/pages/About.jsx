import AboutHero from "../components/AboutUs/AboutHero";
import AboutStory from "../components/AboutUs/AboutStory";
import ChoosingUs from "../components/AboutUs/ChoosingUs";
import ClinicGallery from "../components/AboutUs/ClinicGallery";
import Journey from "../components/AboutUs/Journey";
import OurPurpose from "../components/AboutUs/OurPurpose";

export default function About() {
  return (
    <>
      <AboutHero />
      <AboutStory />
      <Journey />
      <OurPurpose />
      <ChoosingUs />
      <ClinicGallery />
    </>
  );
}