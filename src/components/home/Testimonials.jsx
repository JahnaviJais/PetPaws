import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";
import mayaMilo from "../../assets/home/maya-milo.png";
import oliverLuna from "../../assets/home/oliver-luna.png";
import cats from "../../assets/home/cats.png";

// The first two are from the Figma. The rest are SAMPLES: replace with real reviews.
const reviews = [
  {
    name: "Maya & Milo",
    image: mayaMilo,
    quote:
      "Milo came home looking fresh and feeling relaxed. The team took time to understand what he needed and made his grooming visit feel so easy.",
  },
  {
    name: "Oliver & Luna",
    image: oliverLuna,
    quote:
      "Luna can be shy, but the gentle, patient care made all the difference. I loved knowing she was comfortable and in caring hands.",
  },
  {
    name: "Arjun & Bruno",
    quote:
      "Boarding Bruno for a week felt stress-free. We got photo updates every day, and he came home happy and well rested.",
  },
  {
    name: "Sara & Coco",
    quote:
      "The vet visit was calm and gentle. Everything was explained clearly, and Coco didn’t seem scared at all.",
  },
  {
    name: "Daniel & Pepper",
    quote:
      "Pepper’s training sessions made such a difference. Walks are finally enjoyable, and the team was so patient with us both.",
  },
  {
    name: "Priya & Simba",
    quote:
      "We found everything Simba needs in one place, from his food to a cozy bed. The staff gave great recommendations.",
  },
];

function Avatar({ name, image }) {
  const size = "size-16 shrink-0 rounded-full sm:size-20 lg:size-[min(5.83vw,112px)]";

  if (image) {
    return <img src={image} alt="" className={`${size} object-cover`} />;
  }
  return (
    <span
      aria-hidden="true"
      className={`${size} flex items-center justify-center bg-sand text-2xl font-extrabold lg:text-fluid-title`}
    >
      {name.charAt(0)}
    </span>
  );
}

function ReviewCard({ name, image, quote }) {
  return (
    <article className="flex h-full flex-col rounded-3xl bg-cream p-5 sm:p-7 lg:p-[min(1.9vw,36px)]">
      <div className="flex items-center gap-4 lg:gap-[min(1.56vw,30px)]">
        <Avatar name={name} image={image} />
        <div>
          <h3 className="text-xl font-extrabold leading-[1.45] lg:text-fluid-title-sm">
            {name}
          </h3>
          <p
            role="img"
            aria-label="5 out of 5 stars"
            className="text-lg font-bold leading-[1.45] lg:text-fluid-q"
          >
            ★★★★★
          </p>
        </div>
      </div>

      <blockquote className="mt-5 text-base leading-[1.45] md:text-lg lg:mt-[min(2.3vw,44px)] lg:text-fluid-quote">
        “{quote}”
      </blockquote>
    </article>
  );
}

export default function Testimonials() {
  const trackRef = useRef(null);
  const lastInteraction = useRef(0);
  const [active, setActive] = useState(0);

  const markInteraction = () => {
    lastInteraction.current = Date.now();
  };

  const goTo = useCallback((index) => {
    const el = trackRef.current;
    if (!el || !el.clientWidth) return;
    const next = (index + reviews.length) % reviews.length;
    el.scrollTo({ left: next * el.clientWidth, behavior: "smooth" });
  }, []);

  const handleScroll = () => {
    const el = trackRef.current;
    if (el?.clientWidth) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  // Mobile autoplay: advance every 4.5s unless the user touched something recently
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const id = setInterval(() => {
      const el = trackRef.current;
      if (!el || el.offsetParent === null) return; // hidden on desktop
      if (Date.now() - lastInteraction.current < 8000) return;
      goTo(Math.round(el.scrollLeft / el.clientWidth) + 1);
    }, 4500);

    return () => clearInterval(id);
  }, [goTo]);

  return (
    <section className="px-2 pb-2 pt-10 sm:px-4 lg:pb-[min(2.1vw,41px)] lg:pt-[min(5.4vw,104px)]">
      <div className="relative overflow-hidden rounded-[2rem] bg-ochre pb-10 pt-12 lg:pb-[min(5.2vw,100px)] lg:pt-[min(4vw,76px)]">
        {/* Intro */}
        <SectionIntro
          className="px-6 sm:px-10 lg:px-[min(3.45vw,64px)]"
          textClassName="max-w-[1440px] lg:max-w-[77.6%]"
          eyebrow="Happy pet parents"
          title="Loved by Pets. Trusted by Their Parents."
          text="Nothing makes us happier than seeing pets healthy, happy, and loved. Here’s what pet parents have to say about their experience with us."
        />

        {/* ===== Desktop: infinite marquee ===== */}
        <div className="mt-[min(4.3vw,80px)] hidden overflow-hidden pl-[min(3.45vw,64px)] [mask-image:linear-gradient(to_right,transparent,black_min(3.45vw,64px))] motion-reduce:overflow-x-auto lg:block">
          <div className="flex w-max animate-marquee focus-within:[animation-play-state:paused] hover:[animation-play-state:paused] motion-reduce:animate-none">
            {/* Two identical copies make the loop seamless (-50% translate) */}
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                aria-hidden={copy === 1}
                className="flex gap-[min(1.25vw,24px)] pr-[min(1.25vw,24px)]"
              >
                {reviews.map((review) => (
                  <li
                    key={review.name}
                    className="w-[min(37.7vw,723px)] shrink-0 lg:min-h-[min(20.7vw,398px)]"
                  >
                    <ReviewCard {...review} />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        {/* ===== Mobile / tablet: one review at a time ===== */}
        <div className="mt-8 lg:hidden">
          <ul
            ref={trackRef}
            onScroll={handleScroll}
            onPointerDown={markInteraction}
            onTouchStart={markInteraction}
            className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review) => (
              <li
                key={review.name}
                className="w-full shrink-0 snap-center px-6 sm:px-10"
              >
                <ReviewCard {...review} />
              </li>
            ))}
          </ul>

          {/* Dots + arrows */}
          <div className="mt-6 flex items-center justify-between px-6 sm:px-10">
            <div className="flex items-center gap-2">
              {reviews.map((review, i) => (
                <button
                  key={review.name}
                  type="button"
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === active}
                  onClick={() => {
                    markInteraction();
                    goTo(i);
                  }}
                  className={`h-2.5 rounded-full transition-all ${
                    i === active ? "w-6 bg-forest" : "w-2.5 bg-forest/30"
                  }`}
                />
              ))}
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                aria-label="Previous review"
                onClick={() => {
                  markInteraction();
                  goTo(active - 1);
                }}
                className="flex size-11 items-center justify-center rounded-full bg-cream transition-colors hover:bg-sand"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Next review"
                onClick={() => {
                  markInteraction();
                  goTo(active + 1);
                }}
                className="flex size-11 items-center justify-center rounded-full bg-cream transition-colors hover:bg-sand"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Cats: peeking in from the right edge (desktop only) */}
        <img
          src={cats}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-[0%] z-20 hidden h-[98%] w-auto max-w-none lg:block"
        />
      </div>
    </section>
  );
}