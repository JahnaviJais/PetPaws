import { useState } from "react";
import beagleKitten from "../../assets/contact/beagle-kitten.png";
import pawIcon from "../../assets/contact/paw-icon.png";

const initialForm = { name: "", phone: "", email: "", subject: "", message: "" };

function Field({ label, id, as: Tag = "input", className = "", ...props }) {
  const isTextarea = Tag === "textarea";

  return (
    <div className={`flex flex-col gap-2.5 lg:gap-[min(0.52vw,10px)] ${className}`}>
      <label
        htmlFor={id}
        className="text-base font-bold leading-[1.4] lg:text-[clamp(12px,0.9375vw,18px)]"
      >
        {label}
      </label>
      <Tag
        id={id}
        name={id}
        className={`w-full border border-forest/30 bg-cream px-5 text-base leading-[1.4] text-forest placeholder:text-forest/70 focus:outline-none focus:ring-2 focus:ring-ochre lg:px-[min(1.04vw,20px)] lg:text-[clamp(12px,0.9375vw,18px)] ${
          isTextarea
            ? "min-h-40 resize-y rounded-[20px] py-4 lg:h-[min(10.68vw,205px)] lg:min-h-0 lg:rounded-[min(1.04vw,20px)] lg:py-[min(0.83vw,16px)]"
            : "rounded-full py-4 lg:h-[min(3.59vw,69px)] lg:py-0"
        }`}
        {...props}
      />
    </div>
  );
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setSent(false);
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: send `form` to your backend or an email service
    console.log("Form submitted:", form);
    setSent(true);
    setForm(initialForm);
  };

  return (
    <section
      id="contact-form"
      className="scroll-mt-24 bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:pb-[min(3.5vw,67px)] lg:pt-[min(3.02vw,58px)]"
    >
      <div className="relative mx-auto max-w-[1728px]">
        {/* Decorative paw */}
        <img
          src={pawIcon}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -top-8 left-[76.9%] hidden w-[13.77%] max-w-[238px] md:block lg:-top-[min(1.6vw,31px)]"
        />

        {/* Intro */}
        <p className="mb-3 text-base font-bold uppercase leading-[1.45] lg:mb-[min(1vw,19px)] lg:text-[clamp(13px,1.04vw,20px)]">
          Drop us a message
        </p>
        <h2 className="max-w-[1100px] text-3xl font-extrabold leading-[1.12] md:text-4xl lg:max-w-none lg:text-[clamp(26px,2.708vw,52px)]">
          Have a Question? We&rsquo;d Love to Hear from You.
        </h2>

        <div className="mt-10 grid gap-12 lg:mt-[min(4.48vw,86px)] lg:grid-cols-2 lg:items-center lg:gap-x-[min(5vw,96px)]">
          {/* Form card */}
          <form
            onSubmit={handleSubmit}
            className="rounded-[2rem] bg-sand p-6 sm:p-8 md:rounded-[40px] lg:rounded-[min(2.08vw,40px)] lg:p-[min(2.5vw,48px)]"
          >
            <h3 className="mb-2 text-2xl font-extrabold leading-[1.45] lg:mb-[min(0.42vw,8px)] lg:text-[clamp(20px,1.667vw,32px)]">
              Send Us a Message
            </h3>
            <p className="mb-8 text-base leading-[1.45] md:text-lg lg:mb-[min(2.35vw,45px)] lg:text-[clamp(13px,1.094vw,21px)]">
              Share a few details with us, and we&rsquo;ll get back to you as soon as
              possible.
            </p>

            <div className="flex flex-col gap-5 lg:gap-[min(1.25vw,24px)]">
              <div className="grid gap-5 sm:grid-cols-2 lg:gap-[min(1.25vw,24px)]">
                <Field
                  label="Full Name"
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={handleChange}
                />
                <Field
                  label="Phone Number"
                  id="phone"
                  type="tel"
                  placeholder="Your phone number"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={handleChange}
                />
              </div>

              <Field
                label="Email"
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                value={form.email}
                onChange={handleChange}
              />

              <Field
                label="Subject"
                id="subject"
                type="text"
                placeholder="What would you like to talk about?"
                value={form.subject}
                onChange={handleChange}
              />

              <Field
                as="textarea"
                label="Message"
                id="message"
                placeholder="Your message..."
                required
                value={form.message}
                onChange={handleChange}
              />

              <button
                type="submit"
                className="mt-2 w-full rounded-full bg-forest py-4 text-lg font-bold leading-[1.45] text-cream transition-opacity hover:opacity-90 md:text-xl lg:mt-[min(0.42vw,8px)] lg:h-[min(3.54vw,68px)] lg:py-0 lg:text-[clamp(15px,1.25vw,24px)]"
              >
                Send Message
              </button>

              {sent && (
                <p role="status" className="text-center text-base font-bold md:text-lg">
                  Thank you! We&rsquo;ll get back to you as soon as possible.
                </p>
              )}
            </div>
          </form>

          {/* Right: intro + photo (first on phones, since the text says "form below") */}
          <div className="max-lg:order-first lg:pt-[min(1.67vw,32px)]">
            <h3 className="mb-5 text-3xl font-extrabold leading-[1.12] lg:mb-[min(1.35vw,26px)] lg:text-[clamp(26px,2.708vw,52px)]">
              Let&rsquo;s Start a Conversation!
            </h3>
            <p className="text-lg leading-[1.45] md:text-xl lg:max-w-[91.1%] lg:text-[clamp(14px,1.354vw,26px)]">
              Whether you have questions about our services, want to book an
              appointment, or need a little guidance for your furry companion,
              we&rsquo;re all ears! Fill out the form below, and our team will get in
              touch with you to help with whatever you need.
            </p>
            <img
              src={beagleKitten}
              alt="A happy beagle and a tabby kitten cuddling"
              loading="lazy"
              className="mx-auto mt-8 w-full max-w-[480px] lg:mx-0 lg:mt-[min(2.45vw,47px)] lg:w-[96.5%] lg:max-w-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
}