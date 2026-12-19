import { useState } from "react";
import { ChevronDown } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";

const steps = [
  {
    title: "Choose Your Dates",
    text: "Select your preferred arrival and departure dates.",
  },
  {
    title: "Share Pet Details",
    text: "Tell us about your pet's size, routine, and special requirements.",
  },
  {
    title: "Confirm Availability",
    text: "Our team will respond with the accommodation and package availability for your selected dates.",
  },
  {
    title: "Get Ready for Their Stay",
    text: "Once confirmed, you'll receive the details needed to prepare your furry companion for boarding.",
  },
];

const petSizes = ["Small", "Medium", "Large"];

const controlClass =
  "w-full rounded-xl border border-line bg-cream px-4 py-3 text-base leading-[1.4] text-forest placeholder:text-forest/70 focus:outline-none focus:ring-2 focus:ring-ochre lg:rounded-[min(0.8vw,14px)] lg:px-[min(1.1vw,20px)] lg:py-[min(0.9vw,17px)] lg:text-[clamp(0.85rem,0.95vw,1.15rem)]";

const labelClass =
  "text-sm font-bold leading-[1.4] lg:text-[clamp(0.8rem,0.85vw,1.05rem)]";

function Field({ label, id, children }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      {children}
    </div>
  );
}

function SelectField({ label, id, placeholder, options }) {
  return (
    <Field label={label} id={id}>
      <div className="relative">
        <select
          id={id}
          name={id}
          required
          defaultValue=""
          className={`${controlClass} appearance-none pr-10`}
        >
          <option value="" disabled>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2"
          aria-hidden="true"
        />
      </div>
    </Field>
  );
}

// Booking enquiries are emailed through FormSubmit (https://formsubmit.co).
// Set VITE_BOOKING_EMAIL in .env (see below); swap in the client's email later.
const BOOKING_EMAIL = import.meta.env.VITE_BOOKING_EMAIL;
const BOOKING_ENDPOINT = `https://formsubmit.co/ajax/${BOOKING_EMAIL}`;

export default function BookingSection() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Extra FormSubmit settings
    data.set("_subject", "New pet boarding enquiry - Pet Paws");
    data.set("_template", "table");
    data.set("_replyto", data.get("email"));

    setStatus("sending");
    try {
      const res = await fetch(BOOKING_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="book-a-stay"
      className="scroll-mt-24 bg-cream px-5 py-10 sm:px-8 md:px-12 lg:scroll-mt-28 lg:px-[5%] lg:py-[4vw]"
    >
      <div className="mx-auto max-w-[1800px]">
        <SectionIntro
          eyebrow="Plan their stay"
          title="Plan Their Stay, Your Way."
          text="Planning your pet's stay should be simple and stress-free. Choose your preferred check-in and check-out dates, share a few details about your furry companion, and let us help arrange a comfortable stay. We'll help you plan every little detail so you can travel with peace of mind."
          className="max-w-[1500px] gap-2 lg:gap-3"
        />

        <div className="mt-8 grid grid-cols-1 gap-10 lg:mt-[3vw] lg:grid-cols-[1.1fr_1fr] lg:gap-[6vw]">
          {/* Booking form */}
          <form
            onSubmit={handleSubmit}
            onChange={() => status !== "sending" && setStatus("idle")}
            className="rounded-2xl bg-white/60 p-5 sm:p-7 lg:rounded-[min(1.25vw,24px)] lg:p-[min(2vw,38px)]"
          >
            <h3 className="text-2xl font-extrabold leading-[1.3] lg:text-fluid-title-sm">
              Book Your Pet&rsquo;s Stay
            </h3>

            <fieldset className="mt-4 lg:mt-[min(1vw,18px)]">
              <legend className="text-lg font-bold leading-[1.3] lg:text-fluid-card">
                Select Your Stay Dates
              </legend>
              <p className="mt-1 text-sm leading-[1.4] lg:text-[clamp(0.8rem,0.9vw,1.1rem)]">
                Choose the dates you&rsquo;d like your pet to stay with us.
              </p>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-[min(1vw,18px)] lg:gap-[min(1.2vw,22px)]">
                <Field label="Check-in Date" id="checkIn">
                  <input id="checkIn" name="checkIn" type="date" required className={controlClass} />
                </Field>
                <Field label="Check-out Date" id="checkOut">
                  <input id="checkOut" name="checkOut" type="date" required className={controlClass} />
                </Field>
              </div>
            </fieldset>

            <fieldset className="mt-6 lg:mt-[min(1.6vw,30px)]">
              <legend className="text-lg font-bold leading-[1.3] lg:text-fluid-card">
                A Few Details About Your Pet
              </legend>
              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-[min(1vw,18px)] lg:gap-[min(1.2vw,22px)]">
                <SelectField
                  label="Pet type"
                  id="petType"
                  placeholder="Select pet type"
                  options={["Dog", "Cat", "Other"]}
                />
                <SelectField
                  label="Number of pets"
                  id="petCount"
                  placeholder="Select number"
                  options={["1", "2", "3", "4 or more"]}
                />
              </div>

              <div className="mt-4 lg:mt-[min(1.2vw,22px)]">
                <p className={labelClass}>Pet size</p>
                <div className="mt-2 flex flex-wrap gap-3 lg:gap-[min(0.8vw,14px)]">
                  {petSizes.map((size, i) => (
                    <label key={size} className="cursor-pointer">
                      <input
                        type="radio"
                        name="petSize"
                        value={size}
                        required={i === 0}
                        className="peer sr-only"
                      />
                      <span className="block rounded-xl border border-line bg-cream px-5 py-2.5 text-base font-bold transition-colors peer-checked:border-ochre peer-checked:bg-ochre peer-focus-visible:ring-2 peer-focus-visible:ring-forest lg:rounded-[min(0.8vw,14px)] lg:px-[min(1.5vw,28px)] lg:py-[min(0.8vw,15px)] lg:text-[clamp(0.85rem,0.95vw,1.15rem)]">
                        {size}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:mt-[min(1.2vw,22px)] lg:gap-[min(1.2vw,22px)]">
                <Field label="Your name" id="name">
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Full name"
                    autoComplete="name"
                    required
                    className={controlClass}
                  />
                </Field>
                <Field label="Email address" id="email">
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    className={controlClass}
                  />
                </Field>
              </div>
            </fieldset>

            <button
              type="submit"
              disabled={status === "sending"}
              className="mt-6 w-full rounded-full bg-ochre py-3.5 text-base font-bold uppercase text-forest transition-opacity hover:opacity-90 disabled:opacity-60 lg:mt-[min(1.4vw,26px)] lg:py-[min(0.9vw,17px)] lg:text-[clamp(0.9rem,1vw,1.2rem)]"
            >
              {status === "sending" ? "Sending..." : "Check availability"}
            </button>

            {status === "sent" && (
              <p role="status" className="mt-4 text-center text-base font-bold">
                Thank you! We&rsquo;ll check availability and get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p role="alert" className="mt-4 text-center text-base font-bold">
                Something went wrong. Please try again in a moment.
              </p>
            )}
          </form>

          {/* What happens next */}
          <div className="lg:pt-[min(1vw,18px)]">
            <p className="text-sm font-bold uppercase leading-[1.4] lg:text-[clamp(0.75rem,0.85vw,1.05rem)]">
              What happens next?
            </p>
            <h3 className="mt-3 text-3xl font-extrabold leading-[1.2] lg:mt-[min(0.9vw,16px)] lg:text-fluid-h2-sm">
              A Simple Process <br className="hidden lg:block" />
              for a Happy Stay.
            </h3>

            <ol className="mt-8 flex flex-col gap-6 lg:mt-[min(2.4vw,46px)] lg:gap-[min(2.4vw,46px)]">
              {steps.map(({ title, text }, i) => (
                <li
                  key={title}
                  className="grid grid-cols-[2rem_1fr] gap-x-4 lg:grid-cols-[min(3.2vw,60px)_1fr]"
                >
                  <span className="text-sm font-bold text-bark lg:text-[clamp(0.85rem,0.95vw,1.15rem)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4 className="text-lg font-extrabold leading-[1.3] lg:text-fluid-card">
                      {title}
                    </h4>
                    <p className="mt-1.5 max-w-[32em] text-base leading-[1.5] text-forest/85 lg:mt-[min(0.5vw,10px)] lg:text-[clamp(0.9rem,1vw,1.25rem)]">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}