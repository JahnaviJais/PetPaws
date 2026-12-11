import { Phone, Mail, MapPin } from "lucide-react";
import SectionIntro from "../ui/SectionIntro";

// Placeholder details: replace with the real ones
const methods = [
  {
    title: "Call Us",
    icon: Phone,
    text: "Need a quick answer? Give us a call for assistance with appointments, services, or general enquiries.",
    detail: ["+775 378-6348"],
    href: "tel:+17753786348",
    bg: "bg-linen",
  },
  {
    title: "Email Us",
    icon: Mail,
    text: "Have a detailed enquiry or need more information? Drop us an email and we'll be happy to assist.",
    detail: ["rgarton@outlook.com"],
    href: "mailto:rgarton@outlook.com",
    bg: "bg-sand",
  },
  {
    title: "Visit Us",
    icon: MapPin,
    text: "Want to meet us in person? Visit Pet Paws and let us help you find the right care for your little companion.",
    detail: ["8592 Fairground St.", "Tallahassee, FL 32303"],
    href: "https://www.google.com/maps/search/?api=1&query=8592+Fairground+St+Tallahassee+FL+32303",
    bg: "bg-linen",
  },
];

export default function ContactMethods() {
  return (
    <section className="bg-cream px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:pb-[min(3.75vw,72px)] lg:pt-[min(2.7vw,52px)]">
      <div className="mx-auto max-w-[1728px]">
        <SectionIntro
          eyebrow="We’re here to help"
          title="Let’s Make Getting in Touch Easy."
          text="Whether you have a question about our services, need help choosing the right care for your furry companion, or simply want to know more about Pet Paws, we’re here for you. Choose your preferred way to connect with us, and let our team help make your experience smooth and hassle-free."
          textClassName="max-w-[1680px]"
        />

        {/* Cards */}
        <div className="mt-10 grid gap-4 sm:gap-6 lg:mt-[min(4.4vw,84px)] lg:grid-cols-3 lg:gap-[min(1.25vw,24px)]">
          {methods.map(({ title, icon: Icon, text, detail, href, bg }) => (
            <article
              key={title}
              className={`flex flex-col rounded-[20px] p-6 lg:min-h-[min(16.5vw,316px)] lg:p-[min(1.46vw,28px)] ${bg}`}
            >
              <div className="flex items-center gap-4 lg:gap-[min(1.04vw,20px)]">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ochre lg:size-[clamp(2rem,2.08vw,2.5rem)]">
                  <Icon className="size-6 lg:size-[clamp(1.125rem,1.25vw,1.5rem)]" />
                </span>
                <h3 className="text-2xl font-extrabold leading-[1.45] lg:text-fluid-title-sm">
                  {title}
                </h3>
              </div>

              <p className="mt-5 text-base leading-[1.45] md:text-lg lg:mt-[min(1.46vw,28px)] lg:text-fluid-body">
                {text}
              </p>

              <a
                href={href}
                {...(href.startsWith("http") && {
                  target: "_blank",
                  rel: "noreferrer",
                })}
                className="mt-auto pt-6 text-lg font-bold leading-[1.45] underline-offset-4 hover:underline md:text-xl lg:pt-[min(1.56vw,30px)] lg:text-fluid-lead"
              >
                {detail.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}