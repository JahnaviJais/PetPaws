import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";
import pawPattern from "../../assets/paw-pattern.png";
import contactDog from "../../assets/contact/contact-dog.png";

export default function ContactHero() {
  return (
    <section className="overflow-x-clip px-2 pb-8 pt-2 sm:px-4 lg:pb-[3vw] xl:pt-4">
      <div className="mx-auto">
        <div className="relative rounded-[2rem] bg-ochre pb-12 pt-24 md:rounded-[52px] md:pt-28 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">
          {/* Paw pattern, clipped to the card */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
            <img
              src={pawPattern}
              alt=""
              className="absolute left-0 top-[25%] w-[110%] max-w-none lg:left-10 lg:top-[15%] lg:w-[65%]"
            />
          </div>

          {/* Text */}
          <div className="relative z-20 flex flex-col items-start px-6 sm:px-12 lg:w-[58%] lg:p-0 lg:pl-[3.4%]">
            <span className="mb-4 rounded-full bg-cream px-5 py-2 text-base font-bold uppercase lg:mb-5 lg:px-4 lg:py-1.5 lg:text-base">
              Pet Paws
            </span>

            <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4.1vw,5rem)]">
              We&rsquo;re Just a <span className="text-cream">Paw Away!</span>
            </h1>

            <p className="mb-6 max-w-[680px] text-lg lg:mb-7 lg:max-w-[36em] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
              Have a question, need assistance, or want to learn more about our
              pet care services? We&rsquo;re always happy to hear from you!
              Whether it&rsquo;s about veterinary care, grooming, boarding, or
              anything in between, our team is here to help you and your furry
              companion.
            </p>

            <div className="flex flex-wrap gap-3 lg:gap-6">
              <Button href="#contact-form" size="sm">
                Get in touch
              </Button>
              <Button to="/services" variant="light" size="sm">
                Explore our services
                <ArrowRight className="size-4 md:size-5" />
              </Button>
            </div>
          </div>

          {/* Dog on a cream circle: stacked on mobile, anchored right on desktop */}
          <div className="relative z-10 mx-auto mt-10 aspect-square w-[78%] max-w-[360px] lg:absolute lg:bottom-[5.5%] lg:right-[5.66%] lg:m-0 lg:w-[32.9%] lg:max-w-none">
            <div className="absolute inset-0 rounded-full bg-linen" />
            <img
              src={contactDog}
              alt="A happy dog sitting on a pile of pet food"
              fetchPriority="high"
              className="pointer-events-none absolute left-0 top-[6.9%] w-[98.5%] max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}