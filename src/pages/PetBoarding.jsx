import BoardingHero from "../components/boarding/BoardingHero";
import StayOptions from "../components/boarding/StayOptions";
import StayPackages from "../components/boarding/StayPackages";
import ComfortBanner from "../components/boarding/ComfortBanner";
import PetSizes from "../components/boarding/PetSizes";
import ComfortSpaces from "../components/boarding/ComfortSpaces";
import PlayActivities from "../components/boarding/PlayActivities";
import DailyRoutine from "../components/boarding/DailyRoutine";
import BookingSection from "../components/boarding/BookingSection";
import CareBanner from "../components/boarding/CareBanner";
import FAQ from "../components/FAQ";

export default function PetBoarding() {
  return (
    <>
      <BoardingHero />
      <StayOptions />
      <StayPackages />
      <ComfortBanner />
      <PetSizes />
      <ComfortSpaces />
      <PlayActivities />
      <DailyRoutine />
      <BookingSection />
      <CareBanner />
      <FAQ />
    </>
  );
}