import Button from "../ui/Button";
import veterinaryCTA from "../../assets/OurServices/veterinary-cta.png";

export default function ServicesCTA() {
  return (
    <section className="overflow-hidden bg-cream px-3 pt-0 pb-8 sm:px-5 sm:pb-10 lg:px-[2%] lg:pb-[3vw]">

      <div className="relative mx-auto flex min-h-[130px] max-w-[1856px] items-center overflow-hidden rounded-[20px] bg-ochre px-5 py-6 sm:min-h-[155px] sm:rounded-[24px] sm:px-7 md:min-h-[175px] md:px-9 lg:min-h-[220px] lg:rounded-[32px] lg:px-[3%]">

        {/* Content */}
        <div className="relative z-20 w-[72%] sm:w-[70%] lg:w-[68%]">

          <h2 className="text-base font-extrabold leading-tight sm:text-xl md:text-2xl lg:text-fluid-title">
            Your Pet's Health Deserves the{" "}
            <span className="text-cream">Best Care.</span>
          </h2>

          <p className="mt-2 max-w-[850px] text-[10px] leading-relaxed sm:text-xs md:text-sm lg:text-fluid-small">
            Give your furry companion the attention they deserve. Schedule a
            veterinary consultation and take another step towards a healthier,
            happier life.
          </p>

          <div className="mt-3 sm:mt-4">
            <Button to="/contact" size="sm">
              Contact Us
            </Button>
          </div>

        </div>

        {/* Decorative Pet Image */}
        <img
          src={veterinaryCTA}
          alt="Happy dog and cat together"
          loading="lazy"
          className="absolute bottom-0 right-[1%] z-10 h-[90%] w-auto max-w-[34%] object-contain object-bottom sm:right-[2%] sm:h-[95%] sm:max-w-[32%] lg:right-[3%] lg:h-[95%] lg:max-w-[30%]"
        />

      </div>
    </section>
  );
}