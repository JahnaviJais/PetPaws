import dogPhoto from "../../assets/contact/hours-dog.png";

const hours = [{ days: "Monday – Saturday", time: "9:00 AM – 7:00 PM" }];

const tips = [
  {
    title: "Plan Ahead",
    text: "We recommend contacting us before visiting.",
  },
  {
    title: "Book in Advance",
    text: "Schedule appointments ahead of time for a smoother experience.",
  },
  {
    title: "Need Assistance?",
    text: "Reach out to our team for service-related enquiries.",
  },
];

export default function BusinessHours() {
  return (
    <section className="bg-ochre px-4 py-12 sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:pb-[min(4.7vw,91px)] lg:pt-[min(3.3vw,64px)]">
      <div className="mx-auto grid max-w-[1728px] gap-12 lg:grid-cols-[790fr_784fr] lg:gap-x-[min(8vw,154px)]">
        {/* Left: intro + photo */}
        <div>
          <p className="mb-4 text-base font-bold uppercase leading-[1.45] lg:mb-[min(1vw,19px)] lg:text-fluid-eyebrow">
            When you need us
          </p>

          <h2 className="mb-3 text-3xl font-extrabold leading-[1.12] md:text-4xl lg:mb-[min(0.63vw,12px)] lg:text-fluid-h2">
            <span className="block">
              Here When <span className="text-cream">Your Little</span>
            </span>
            <span className="block">Companion Needs Us.</span>
          </h2>

          <p className="mb-8 text-base leading-[1.45] md:text-lg lg:mb-[min(1.9vw,37px)] lg:text-fluid-lead">
            We know that your furry companion&rsquo;s needs don&rsquo;t always
            follow a schedule. Whether you&rsquo;re planning a visit, booking a
            grooming session, or looking for the right care, we&rsquo;re here to
            help. Check our working hours below and plan your visit to Pet Paws
            with ease.
          </p>

          <img
            src={dogPhoto}
            alt="A golden retriever being gently petted on a cozy sofa"
            loading="lazy"
            className="aspect-[16/9] w-full rounded-3xl object-cover lg:aspect-[790/236]"
          />
        </div>

        {/* Right: hours + tips */}
        <div className="lg:pt-[min(0.52vw,10px)]">
          <h3 className="pb-5 text-2xl font-extrabold leading-[1.45] lg:pb-[min(1.35vw,26px)] lg:text-fluid-title">
            Our Working Hours
          </h3>
          <div className="h-px bg-moss" />

          <div className="pt-6 lg:pt-[min(1.56vw,30px)]">
            {hours.map(({ days, time }) => (
              <div
                key={days}
                className="flex flex-col gap-1 font-bold leading-[1.45] text-cream sm:grid sm:grid-cols-[52%_1fr]"
              >
                <span className="text-lg md:text-xl lg:text-fluid-hours">{days}</span>
                <span className="text-lg md:text-xl lg:text-fluid-hours">{time}</span>
              </div>
            ))}
            <p className="mt-4 text-base leading-[1.45] md:text-lg lg:mt-[min(0.94vw,18px)] lg:text-fluid-body">
              Sunday: Closed
            </p>
          </div>

          <h3 className="mb-6 mt-10 text-xl font-extrabold leading-[1.45] md:text-2xl lg:mb-[min(1.25vw,24px)] lg:mt-[min(2.7vw,52px)] lg:text-fluid-title-sm">
            A Few Things to Keep in Mind
          </h3>

          <dl className="flex flex-col gap-5 lg:gap-[min(1.15vw,22px)]">
            {tips.map(({ title, text }) => (
              <div key={title}>
                <dt className="mb-1 text-lg font-bold leading-[1.45] text-sand lg:text-fluid-lead">
                  {title}
                </dt>
                <dd className="text-base leading-[1.45] md:text-lg lg:text-fluid-body">
                  {text}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}