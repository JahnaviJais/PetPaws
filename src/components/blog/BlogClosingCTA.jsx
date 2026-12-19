import { ArrowRight } from "lucide-react";
import Button from "../ui/Button";

export default function BlogClosingCTA() {
  return (
    <section className="bg-ochre px-4 py-14 text-center sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(4.8vw,88px)]">
      <div className="mx-auto flex max-w-[920px] flex-col items-center">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-forest/85 sm:text-sm">
          A Little Knowledge, A Lot of Love
        </p>

        <h2 className="mt-3 text-balance text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-4 lg:text-fluid-h2">
          <span className="block">Happy Pets. Happier Pet Parents.</span>
          <span className="block">A Lifetime of Love.</span>
        </h2>

        <p className="mt-3.5 text-sm font-medium text-forest/85 sm:text-base lg:mt-4 lg:text-fluid-lead">
          Because every little paw deserves the very best.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 lg:mt-9 lg:gap-4">
          <Button href="#explore-articles" variant="dark" size="sm">
            Explore More Articles
            <ArrowRight className="size-4 max-[370px]:size-3" />
          </Button>
          <Button to="/contact" variant="light" size="sm">
            Contact Pet Paws
          </Button>
        </div>
      </div>
    </section>
  );
}
