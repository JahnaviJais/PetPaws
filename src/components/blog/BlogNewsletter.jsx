import { useState } from "react";
import { Check } from "lucide-react";
import { newsletterFeatures } from "../../data/blogData";
import missionDog from "../../assets/AboutUs/mission-dog.png";
import visionCat from "../../assets/AboutUs/vision-cat.png";

export default function BlogNewsletter() {
  const [email, setEmail] = useState("");
  const [submittedEmail, setSubmittedEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubmittedEmail(trimmed);
    setEmail("");
  };

  return (
    <section className="overflow-x-clip">
      {/* Top Cream Intro + 4-Column Feature Row */}
      <div className="bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(4.8vw,88px)]">
        <div className="mx-auto max-w-[1728px]">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-bark sm:text-sm lg:text-fluid-eyebrow">
            A Little Love in Your Inbox
          </p>

          <h2 className="mt-2.5 max-w-[20em] text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-3 lg:text-fluid-h2">
            A Little Pet Care Inspiration, Delivered to You.
          </h2>

          <p className="mt-4 max-w-[78ch] text-sm leading-relaxed text-forest/80 sm:text-base lg:text-fluid-lead">
            Good pet parenting starts with staying informed. Subscribe to our
            newsletter and receive helpful pet-care tips, expert insights,
            grooming advice, nutrition guidance, and the latest stories from Pet
            Paws. Because every little tip can make a big difference in your
            furry companion&rsquo;s life.
          </p>

          <h3 className="mt-10 text-lg font-extrabold text-forest sm:text-xl lg:mt-12 lg:text-fluid-card">
            What&rsquo;s Waiting in Your Inbox?
          </h3>

          <div className="mt-5 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {newsletterFeatures.map((item) => (
              <div key={item.number} className="border-t border-tan/75 pt-4">
                <span className="text-xs font-bold tracking-wider text-bark tabular-nums sm:text-sm">
                  {item.number}
                </span>
                <h4 className="mt-2 text-base font-extrabold leading-snug text-forest sm:text-lg lg:text-fluid-card">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-forest/75 sm:text-base lg:text-fluid-small">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Soft Visual Subscribe Band with Peeking Dog & Cat */}
      <div className="relative overflow-hidden bg-[#F7F3EE] pt-10 sm:pt-12 lg:pt-16">
        {/* Soft Sage Curved Corner Shapes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 size-72 rounded-full bg-sage/85 sm:size-96 lg:-left-16 lg:size-[440px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 size-72 rounded-full bg-sage/85 sm:size-96 lg:-right-16 lg:size-[440px]"
        />

        {/* Headline + Peeking Pets */}
        <div className="relative z-10 mx-auto max-w-[1728px] px-4 sm:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ochre sm:text-xs">
              A Little Tip Can Make a Big Difference
            </p>
            <h3 className="mt-2 text-2xl font-extrabold leading-tight text-forest sm:text-3xl lg:text-fluid-title">
              Join the Pet Paws newsletter.
            </h3>
          </div>

          {/* Left Dog & Right Cat peeking over the form shelf */}
          <div className="mt-6 flex items-end justify-between gap-4 sm:px-4 lg:mt-4 lg:px-8">
            <img
              src={missionDog}
              alt="Smiling corgi peeking over the newsletter signup bar"
              loading="lazy"
              className="pointer-events-none h-[120px] w-auto object-contain object-bottom sm:h-[165px] lg:h-[225px]"
            />
            <img
              src={visionCat}
              alt="Curious tabby cat peeking over the newsletter signup bar"
              loading="lazy"
              className="pointer-events-none h-[110px] w-auto object-contain object-bottom sm:h-[155px] lg:h-[210px]"
            />
          </div>
        </div>

        {/* Rounded Foreground Form Shelf */}
        <div className="relative z-20 -mt-3 rounded-t-[2.5rem] bg-[#F2ECE3] px-4 pb-12 pt-8 sm:-mt-5 sm:rounded-t-[3.5rem] sm:pb-14 sm:pt-10 lg:px-8 lg:pb-16 lg:pt-12">
          <div className="mx-auto max-w-[540px] text-center">
            {submittedEmail ? (
              <div className="inline-flex items-center gap-2.5 rounded-full bg-cream px-6 py-3.5 text-sm font-bold text-forest shadow-xs sm:text-base">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span>
                  Thank you for subscribing! Updates will go to{" "}
                  <strong className="font-extrabold">{submittedEmail}</strong>.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-3 rounded-3xl bg-cream p-2 shadow-xs sm:flex-row sm:items-center sm:rounded-full sm:p-1.5"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError("");
                  }}
                  placeholder="Your email address"
                  autoComplete="email"
                  className="min-h-[44px] flex-1 bg-transparent px-4 text-sm font-medium text-forest placeholder:text-forest/50 focus:outline-none sm:text-base"
                />
                <button
                  type="submit"
                  className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-full bg-ochre px-7 py-2.5 text-sm font-bold text-forest transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:text-base"
                >
                  Subscribe
                </button>
              </form>
            )}

            {error && (
              <p
                role="alert"
                className="mt-2.5 text-xs font-bold text-[#9E3A26] sm:text-sm"
              >
                {error}
              </p>
            )}

            <p className="mt-3 text-xs text-forest/65">
              By subscribing, you agree to our Privacy Policy. Unsubscribe
              anytime.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
