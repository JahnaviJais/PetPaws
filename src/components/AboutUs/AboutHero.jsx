
import Button from "../ui/Button";
import aboutCat from "../../assets/AboutUs/about-cat.png";
import pawPattern from "../../assets/paw-pattern.png";

export default function AboutHero() {
    return (
        <section className="overflow-x-clip px-2 pb-5 pt-2 sm:px-4 lg:pb-[1.5vw] xl:pt-4">
            <div className="mx-auto">
                <div className="relative rounded-[2rem] bg-ochre px-6 pt-24 max-md:flex max-md:h-[calc(100svh-2.5rem)] max-md:overflow-hidden max-md:flex-col sm:px-10 md:rounded-[52px] md:px-12 md:pt-32 lg:flex lg:min-h-[34rem] lg:items-center lg:px-0 lg:pb-12 lg:pt-[7.5rem] xl:aspect-[1856/830] xl:min-h-0 xl:pt-[8.5rem]">

                    {/* Paw Pattern */}
                    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
                        <img
                        src={pawPattern}
                        alt=""
                        className="absolute -left-[2%] top-[5%] w-[110%] max-w-none lg:left-0 lg:top-[15%] lg:w-[65%]"
                        />
                    </div>

                    {/* Text Content */}
                    <div className="relative z-20 flex shrink-0 flex-col items-start pb-2 md:pb-10 lg:w-[58%] lg:pb-0 lg:pl-[3.4%]">

                        <span className="mb-3 rounded-full bg-cream px-3 py-1 text-xs font-bold uppercase md:mb-5 md:px-4 md:py-1.5 md:text-sm lg:mb-5 lg:text-base">
                        Get to know us
                        </span>

                        <h1 className="mb-3 max-w-[750px] text-[clamp(1.5rem,4.2svh,2.25rem)] font-extrabold leading-[1.08] sm:text-5xl md:mb-5 md:text-6xl lg:mb-5 lg:text-[clamp(2.5rem,4.1vw,5rem)]">
                        We're Here to Make Every{" "}
                        <span className="text-cream">Paw Feel Loved.</span>
                        </h1>

                        <p className="mb-4 max-w-[620px] text-[clamp(0.75rem,1.9svh,1rem)] leading-snug md:mb-6 md:text-base md:leading-relaxed lg:mb-7 lg:max-w-[90%] lg:text-[clamp(0.95rem,1.05vw,1.25rem)]">
                        Get to know the passion, purpose, and people behind our pet care
                        family. From our journey and values to the dedicated team that
                        makes it all possible, discover what inspires us to provide
                        loving care for every furry companion.
                        </p>

                        <Button to="/contact" size="sm">
                        Get in touch
                        </Button>
                    </div>
                  
                    {/* Cat Image Section */}
                    <div className="relative z-10 mx-auto mt-2 flex w-full min-h-0 flex-1 justify-center
                        md:mt-3 md:h-[280px] md:flex-none md:max-w-[380px]
                        lg:absolute lg:bottom-[-3%] lg:right-[3.5%] lg:mt-0 lg:h-[85%] lg:w-[36%] lg:max-w-none lg:items-end">

                        {/* Cream Arch Background */}
                        <div className="absolute bottom-[5%] left-1/2 h-[90%] w-[88%] -translate-x-1/2 rounded-t-full bg-cream
                            md:bottom-[6%] md:h-[90%] md:w-[82%]
                            lg:bottom-[15%] lg:h-[75%] lg:w-[95%] lg:max-w-none"
                        />

                        {/* Cat */}
                        <img
                            src={aboutCat}
                            alt="An adorable orange tabby cat"
                            fetchPriority="high"
                            className="
                                relative z-10
                                h-full
                                w-auto
                                max-w-[95%]
                                object-contain
                                object-bottom
                                origin-bottom
                                scale-[1.2]
                                translate-y-[4%]
                                md:scale-[1.12]
                                md:-translate-y-[1%]
                                lg:h-full
                                lg:w-auto
                                lg:max-w-none
                                lg:origin-bottom
                                lg:scale-[1.3]
                                lg:translate-y-0
                                lg:-translate-x-[8%]"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}