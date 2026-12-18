import purposePets from "../../assets/AboutUs/purpose-pets.png";

export default function BlogKnowledgeBanner() {
  return (
    <section className="bg-cream px-4 pb-14 pt-4 sm:px-8 sm:pb-16 lg:px-[min(5vw,96px)] lg:pb-[min(5.2vw,96px)] lg:pt-[min(2vw,36px)]">
      <div className="mx-auto max-w-[1728px]">
        <div className="grid grid-cols-1 items-end overflow-hidden rounded-[2rem] bg-sand md:rounded-[36px] lg:grid-cols-[1.1fr_0.9fr]">
          {/* Left Copy */}
          <div className="px-6 pb-6 pt-8 sm:px-10 sm:pt-10 lg:self-center lg:py-[min(3.5vw,60px)] lg:pl-[min(4vw,72px)] lg:pr-8">
            <h2 className="text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:text-fluid-h2">
              Better Knowledge. Better Care.
              <span className="mt-1 block text-ochre">Happier Paws.</span>
            </h2>

            <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:mt-5 lg:text-fluid-body">
              Being a responsible pet parent starts with staying informed. Learn
              from trusted veterinary resources, understand your
              companion&rsquo;s changing needs, and work with your veterinarian
              to support their health throughout life.
            </p>
          </div>

          {/* Right Pets Illustration resting flush along the bottom edge */}
          <div className="flex items-end justify-center px-4 pt-2 sm:px-8 lg:justify-end lg:px-6 lg:pt-6">
            <img
              src={purposePets}
              alt="A happy golden retriever and tabby cat lying side by side"
              loading="lazy"
              className="block max-h-[210px] w-auto max-w-full object-contain object-bottom sm:max-h-[240px] lg:max-h-[270px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
