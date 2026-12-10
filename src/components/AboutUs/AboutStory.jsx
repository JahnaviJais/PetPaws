
import SectionIntro from "../ui/SectionIntro";
import storyImage from "../../assets/AboutUs/about-story.png";

export default function AboutStory() {
  return (
    <section className="bg-cream px-5 pt-8 pb-12 sm:px-8 sm:pt-9 md:px-12 md:pt-10 lg:px-[5%] lg:pt-[2.5vw] lg:pb-[6vw]">

      <div className="mx-auto max-w-[1800px]">

        {/* Section Introduction */}
        <SectionIntro
          eyebrow="How it all began"
          title="Every Great Journey Begins with a Little Love."
          text="Our story began with a simple belief: pets deserve the same love, attention, and care that we give to every member of our family. What started as a passion for animals grew into a bigger purpose, creating a place where pets feel safe, pet parents feel confident, and every little paw receives the care it deserves."
          className="max-w-[1000px] gap-3 lg:gap-[min(1vw,16px)]"
        />

        {/* Story Content */}
        <div className="mt-10 grid grid-cols-1 items-center gap-8 sm:mt-12 md:gap-10 lg:mt-10 lg:grid-cols-2 lg:gap-[6%]">

          {/* Left: Story Image */}
          <div className="overflow-hidden rounded-2xl sm:rounded-[24px]">
            <img
              src={storyImage}
              alt="A little puppy enjoying a happy moment"
              className="aspect-[1.08/1] w-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Right: Brand Story */}
          <div className="flex flex-col items-start">

            <span className="mb-5 text-xs font-bold uppercase tracking-wide sm:text-sm">
              The Idea Behind Our Brand
            </span>

            <h2 className="mb-5 text-2xl font-extrabold leading-[1.15] sm:text-3xl lg:text-fluid-h2">
              We Wanted to Make Pet Care Feel Different.
            </h2>

            <div className="flex flex-col gap-4 text-sm leading-relaxed sm:text-base lg:text-fluid-lead">

              <p>
                We believe pet care should never feel like a routine service.
                Every pet has a unique personality, different needs, and its
                own way of expressing love.
              </p>

              <p>
                That's why we focus on understanding each pet individually
                and making every experience as comfortable and positive as
                possible.
              </p>

              <p>
                Our goal has always been simple: to make quality pet care
                a little easier for pet parents and a lot more enjoyable
                for their furry companions.
              </p>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}