import purposePets from "../../assets/blog/purpose-pets.png";

export default function BlogKnowledgeBanner() {
  return (
    <section className="overflow-x-clip bg-cream px-4 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-10 lg:px-[min(5vw,96px)] lg:pb-[min(3.5vw,60px)] lg:pt-[min(3.5vw,64px)]">
      <div className="mx-auto max-w-[1728px]">
        <div className="relative flex flex-col rounded-[2rem] bg-sand md:rounded-[32px] lg:flex-row lg:items-center">
          {/* Left Copy */}
          <div className="relative z-10 px-6 pb-4 pt-8 sm:px-10 sm:pt-10 lg:w-[62%] lg:py-[min(3.1vw,54px)] lg:pl-[min(3.5vw,60px)] lg:pr-6">
            <h2 className="text-2xl font-extrabold leading-[1.12] text-forest sm:text-3xl lg:text-[clamp(1.85rem,2.6vw,3.15rem)]">
              <span className="lg:whitespace-nowrap">
                Better Knowledge. Better Care.
              </span>
              <span className="mt-1 block text-ochre">Happier Paws.</span>
            </h2>

            <p className="mt-3.5 max-w-[64ch] text-sm leading-relaxed text-forest/85 sm:text-base lg:mt-4 lg:text-[clamp(0.9rem,1.02vw,1.18rem)]">
              Being a responsible pet parent starts with staying informed. Learn
              from trusted veterinary resources, understand your
              companion&rsquo;s changing needs, and work with your veterinarian
              to support their health throughout life.
            </p>
          </div>

          {/* Right Pets Illustration resting flush along bottom-right and rising slightly above the top edge on desktop */}
          <div className="flex justify-center overflow-hidden rounded-b-[2rem] px-4 pt-2 sm:px-8 md:rounded-b-[32px] lg:pointer-events-none lg:absolute lg:bottom-0 lg:right-0 lg:h-[122%] lg:w-[40%] lg:items-end lg:justify-end lg:overflow-visible lg:rounded-none lg:p-0">
            <img
              src={purposePets}
              alt="A smiling corgi and tabby cat resting side by side on a plush bed"
              loading="lazy"
              className="block max-h-[210px] w-auto max-w-full object-contain object-bottom sm:max-h-[250px] lg:h-full lg:max-h-none lg:rounded-br-[32px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
