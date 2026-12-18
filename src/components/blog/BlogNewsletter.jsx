import { useState } from "react";
import { Check } from "lucide-react";
import { newsletterFeatures } from "../../data/blogData";
import newsletterImg from "../../assets/blog/newsletterImg.png";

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

      {/* Bottom Visual Subscribe Band built around newsletterImg.png */}
      <div className="bg-gradient-to-b from-[#faf1ea] from-70% to-[#f5eee6]">
        <div className="relative mx-auto max-w-[1920px]">
          {/* Mobile heading stacked above artwork so pets stay clear and readable */}
          <div className="px-4 pb-2 pt-10 text-center md:hidden">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-ochre sm:text-xs">
              A Little Tip Can Make a Big Difference
            </p>
            <h3 className="mt-2 text-balance text-2xl font-extrabold leading-tight text-forest sm:text-3xl">
              Join the Pet Paws newsletter.
            </h3>
          </div>

          {/* Artwork stage */}
          <div className="relative">
            <img
              src={newsletterImg}
              alt="A smiling golden retriever and curious tabby cat resting their paws over the newsletter signup bar"
              loading="lazy"
              className="block aspect-[1911/1076] w-full select-none object-cover"
            />
            {/* Soft mobile edge fades so header & form shelf merge seamlessly */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#faf1ea] to-transparent md:hidden"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-[#f5eee6] to-transparent md:hidden"
            />

            {/* Tablet/Desktop headline positioned in the open space between the dog and cat */}
            <div className="pointer-events-none absolute left-[52%] top-[39%] hidden w-[32%] -translate-x-1/2 -translate-y-1/2 text-center md:block">
              <p className="text-[clamp(0.625rem,0.78vw,0.9rem)] font-bold uppercase tracking-[0.13em] text-ochre">
                A Little Tip Can Make a Big Difference
              </p>
              <h3 className="mt-[clamp(0.35rem,0.7vw,0.85rem)] text-balance text-[clamp(1.25rem,2.5vw,3rem)] font-extrabold leading-[1.1] text-forest">
                Join the Pet Paws newsletter.
              </h3>
            </div>
          </div>

          {/* Single accessible signup form:
              - Mobile (< md): stacked seamlessly on matching #f5eee6 shelf below image
              - Tablet/Desktop (md+): overlaid directly onto the curved cream shelf (bottom ~25%) */}
          <div className="bg-[#f5eee6] px-4 pb-12 pt-2 md:absolute md:inset-x-0 md:bottom-0 md:flex md:h-[24.5%] md:flex-col md:items-center md:justify-center md:bg-transparent md:px-6 md:py-0">
            <div className="mx-auto w-full max-w-[min(92vw,540px)] text-center md:max-w-[clamp(420px,36vw,560px)]">
              {submittedEmail ? (
                <div className="inline-flex items-center gap-2.5 rounded-full border border-tan/40 bg-[#fffdf9] px-5 py-3 text-sm font-bold text-forest shadow-[0_10px_28px_rgba(41,50,38,0.08)] sm:px-6 sm:py-3.5 sm:text-base">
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
                  className="flex flex-col gap-2.5 rounded-3xl border border-tan/40 bg-[#fffdf9] p-2 shadow-[0_10px_28px_rgba(41,50,38,0.08)] sm:flex-row sm:items-center sm:rounded-full sm:p-1.5"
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
                    className="min-h-[44px] flex-1 bg-transparent px-4 text-sm font-medium text-forest placeholder:text-forest/50 focus:outline-none md:min-h-[40px] lg:min-h-[46px] sm:text-base"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-full bg-ochre px-7 py-2.5 text-sm font-bold text-forest transition-colors hover:bg-[#b87f28] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest md:min-h-[40px] md:px-6 lg:min-h-[46px] lg:px-8 sm:text-base"
                  >
                    Subscribe
                  </button>
                </form>
              )}

              {error && (
                <p
                  role="alert"
                  className="mt-2 text-xs font-bold text-[#9E3A26] sm:text-sm"
                >
                  {error}
                </p>
              )}

              <p className="mt-2.5 text-xs text-forest/65 md:mt-[clamp(0.4rem,0.65vw,0.85rem)] lg:text-[13px]">
                By subscribing, you agree to our Privacy Policy. Unsubscribe
                anytime.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
