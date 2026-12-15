import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import vetPets from "../../assets/OurServices/vet-hero-pets.png";

export default function VeterinaryHero() {
    return (
        <section className="overflow-x-clip px-2 pb-5 pt-2 sm:px-4 lg:pb-[1.5vw] xl:pt-4">
            <div className="relative mx-auto overflow-hidden rounded-[2rem] bg-ochre px-6 pt-24 text-forest sm:px-10 md:rounded-[40px] md:px-12 md:pt-32 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">

                {/* Decorative Background */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -right-10 -top-10 size-52 rounded-full bg-cream/10 blur-3xl" />
                    <div className="absolute -left-12 bottom-0 size-48 rounded-full bg-cream/10 blur-3xl" />
                </div>

                {/* Left Content */}
                <div className="relative z-20 flex flex-col items-start pb-4 lg:w-[58%] lg:p-0 lg:pl-[3.4%]">

                    {/* Eyebrow */}
                    <span className="mb-4 rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase sm:px-4 sm:text-sm lg:mb-5">
                        Veterinary Care
                    </span>

                    {/* Heading */}
                    <h1 className="mb-4 max-w-[700px] text-[clamp(2rem,4.2vw,3.5rem)] font-extrabold leading-[1.08]">
                        Expert Care for{" "}
                        <span className="text-cream">
                        Healthier, Happier Pets.
                        </span>
                    </h1>

                    {/* Description */}
                    <p className="mb-6 max-w-[580px] text-sm leading-relaxed text-forest/85 sm:text-base lg:mb-7 lg:max-w-[90%] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
                        Your pet's health means everything to us. From routine checkups
                        to specialized medical attention, we're here to provide
                        compassionate veterinary care at every stage of their life.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-nowrap items-center gap-2 sm:gap-4">

                        <Link
                            to="/products"
                            className="inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-cream px-5 py-3 text-xs font-bold uppercase text-forest transition-colors hover:bg-sand max-[370px]:px-3 max-[370px]:py-2 max-[370px]:text-[9px] sm:px-6 sm:text-sm"
                            >
                            Visit Our Store
                        </Link>

                        <Link
                            to="/services"
                            className="inline-flex shrink-0 items-center justify-center gap-1 rounded-full bg-forest px-5 py-3 text-xs font-bold uppercase text-cream transition-colors hover:bg-forest/90 max-[370px]:gap-1 max-[370px]:px-3 max-[370px]:py-2 max-[370px]:text-[9px] sm:gap-2 sm:px-6 sm:text-sm"
                            >
                            Our Services
                            <ArrowRight className="size-4 max-[370px]:size-3" />
                        </Link>
                    </div>
                </div>

                {/* Right Image Section */}
                <div className="relative mx-auto mt-5 flex h-[260px] w-full max-w-[420px] items-end justify-center sm:h-[340px] lg:absolute lg:bottom-0 lg:right-[2%] lg:mt-0 lg:h-[78%] lg:w-[40%] lg:max-w-none">

                    {/* Cream Arch Background */}
                    <div className="absolute bottom-[5%] left-1/2 h-[90%] w-[88%] -translate-x-1/2 rounded-t-full bg-cream
                    sm:bottom-[6%] sm:h-[90%] sm:w-[82%]
                    lg:bottom-[8%] lg:h-[75%] lg:w-[95%]"
                    />

                    {/* Pets Image */}
                    <img
                        src={vetPets}
                        alt="A dog and cat receiving veterinary care"
                        fetchPriority="high"
                        className="relative z-10 h-full w-auto max-w-[100%] object-contain object-bottom lg:max-w-none"
                    />

                </div>

            </div>
        </section>
    );
}