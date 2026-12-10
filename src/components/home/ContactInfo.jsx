const info = [
  {
    title: "Visit Our Clinic",
    lines: ["123 Pawprint Lane", "Brookfield, NY 10001"],
  },
  {
    title: "Call Us",
    lines: ["+1 (212) 555-0148"],
    href: "tel:+12125550148",
  },
  {
    title: "Email Us",
    lines: ["hello@petpaws.example"],
    href: "mailto:hello@petpaws.example",
  },
  {
    title: "Working Hours",
    lines: ["Mon–Sat: 9 AM–7 PM", "Sun: Closed"],
  },
];

export default function ContactInfo() {
  return (
    <section className="relative overflow-hidden bg-sage px-4 pb-16 pt-14 sm:px-8 xl:px-24 xl:pb-[66px] xl:pt-[100px]">
      {/* Decorative circles (all concentric) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {/* Right group */}
        <div className="absolute -right-24 -top-24 size-72 rounded-full bg-[#f4ead4] lg:-right-[20.8vw] lg:-top-[21.4vw] lg:size-[49.5vw]" />
        <div className="absolute -right-[68px] -top-[68px] size-[14.5rem] rounded-full bg-[#e9c98e] lg:-right-[16.1vw] lg:-top-[16.7vw] lg:size-[40.1vw]" />
        <div className="absolute -right-12 -top-12 size-48 rounded-full bg-[#d2dcc4] lg:-right-[12.5vw] lg:-top-[13vw] lg:size-[32.8vw]" />

        {/* Left group */}
        <div className="absolute -bottom-24 -left-24 size-72 rounded-full bg-[#f4e8d0] lg:bottom-auto lg:-left-[17.2vw] lg:top-[18.2vw] lg:size-[46.9vw]" />
        <div className="absolute -bottom-[77px] -left-[77px] size-[250px] rounded-full bg-[#ebd09d] lg:bottom-auto lg:-left-[14.1vw] lg:top-[21.4vw] lg:size-[40.6vw]" />

        {/* Dots */}
        <div className="absolute left-[66.9%] top-[100px] hidden size-6 rounded-full bg-ochre xl:block" />
        <div className="absolute left-[69.5%] top-[143px] hidden size-3 rounded-full bg-[#8a9378] xl:block" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1728px]">
        {/* Intro */}
        <div className="flex max-w-[1450px] flex-col gap-4 md:gap-6">
          <p className="text-base font-bold uppercase leading-[1.4] md:text-xl">
            We&rsquo;re here for you
          </p>
          <h2 className="text-3xl font-extrabold leading-[1.12] md:text-5xl xl:text-[52px]">
            Let&rsquo;s Make Every Paw Feel Loved!
          </h2>
        </div>

        {/* Info cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 md:mt-10 xl:grid-cols-4 xl:gap-8">
          {info.map(({ title, lines, href }) => (
            <div
              key={title}
              className="flex flex-col gap-4 rounded-[2rem] bg-cream p-6 xl:min-h-[239px] xl:gap-5 xl:p-7"
            >
              <h3 className="text-xl font-bold leading-[1.4] md:text-2xl xl:text-[28px]">
                {title}
              </h3>
              <div className="break-words text-lg leading-[1.4] md:text-xl xl:text-2xl">
                {lines.map((line) =>
                  href ? (
                    <a
                      key={line}
                      href={href}
                      className="underline-offset-4 hover:underline"
                    >
                      {line}
                    </a>
                  ) : (
                    <p key={line}>{line}</p>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}