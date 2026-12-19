import careBanner from "../../assets/boarding/care-banner.png";

export default function CareBanner() {
  return (
    <section className="overflow-x-clip bg-cream px-3 pb-8 pt-4 sm:px-5 sm:pb-10 lg:px-[2%] lg:pb-[3vw] lg:pt-[1vw]">
      <div className="relative mx-auto max-w-[1856px] overflow-hidden rounded-[24px] bg-ochre px-6 pt-8 sm:px-8 md:px-10 lg:flex lg:min-h-[14rem] lg:items-center lg:rounded-[36px] lg:px-[3%] lg:py-[3vw]">
        <div className="relative z-20 lg:max-w-[62%]">
          <p className="text-xs font-bold uppercase leading-[1.4] lg:text-[clamp(0.75rem,0.85vw,1.05rem)]">
            Their comfort, our priority
          </p>
          <h2 className="mt-2 text-3xl font-extrabold leading-[1.15] lg:mt-[min(0.7vw,13px)] lg:text-[clamp(1.75rem,2.8vw,3.4rem)]">
            While You&rsquo;re Away, <br className="hidden sm:block" />
            They&rsquo;re in Caring Hands.
          </h2>
          <p className="mt-3 max-w-[40em] text-base leading-[1.5] lg:mt-[min(1vw,18px)] lg:text-fluid-small">
            Every pet deserves a place where they feel safe, comfortable, and
            loved. Because their happiness matters, even when you&rsquo;re away.
          </p>
        </div>

        <img
          src={careBanner}
          alt="A beagle and a tabby cat cuddling together"
          loading="lazy"
          className="relative z-10 mx-auto mt-6 block h-40 w-auto max-w-full object-contain object-bottom sm:h-48 lg:absolute lg:bottom-0 lg:right-[2%] lg:mt-0 lg:h-[88%]"
        />
      </div>
    </section>
  );
}