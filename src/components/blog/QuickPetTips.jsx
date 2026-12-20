import { useState } from "react";
import { Check, PawPrint } from "lucide-react";
import { parentingReminders, quickTipTabs } from "../../data/blogData";

export default function QuickPetTips() {
  const [activeTabId, setActiveTabId] = useState(quickTipTabs[0].id);

  const activeTab =
    quickTipTabs.find((tab) => tab.id === activeTabId) || quickTipTabs[0];

  return (
    <section id="quick-pet-tips" className="scroll-mt-24 overflow-x-clip">
      {/* Top Cream Header + 4 Interactive Tabs */}
      <div className="bg-cream px-4 pb-10 pt-10 sm:px-8 md:pb-12 md:pt-12 lg:px-[min(5vw,96px)] lg:pb-[min(3.5vw,60px)] lg:pt-[min(3.5vw,64px)]">
        <div className="mx-auto max-w-[1728px] text-center">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-ochre sm:text-sm lg:text-fluid-eyebrow">
            Little Tips, Lots of Love
          </p>

          <h2 className="mx-auto mt-2.5 text-balance text-3xl font-extrabold leading-[1.12] text-forest sm:text-4xl lg:mt-3 lg:text-fluid-h2">
            Simple Tips for Happier,{" "}
            <span className="text-ochre">Healthier Pets.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-[96ch] text-sm leading-relaxed text-forest/85 sm:text-base lg:text-[clamp(0.95rem,1.08vw,1.25rem)]">
            Sometimes, the smallest changes make the biggest difference in your
            pet&rsquo;s life. From maintaining healthy daily routines to keeping
            them active, clean, and comfortable, discover simple pet-care tips
            that can make every day a little better for your furry companion.
          </p>

          {/* 4 Category Tabs: single row on desktop */}
          <div
            role="tablist"
            aria-label="Quick pet care tip categories"
            className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:mt-10 lg:flex-nowrap lg:justify-between lg:gap-4"
          >
            {quickTipTabs.map((tab) => {
              const isActive = tab.id === activeTab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTabId(tab.id)}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-xs font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:px-5 sm:text-sm lg:px-5 xl:px-7 xl:text-[15px] ${
                    isActive
                      ? "border border-forest bg-forest text-cream"
                      : "border border-forest/65 bg-cream text-forest hover:bg-sand/70"
                  }`}
                >
                  <span className="tabular-nums text-ochre">{tab.number}</span>
                  <span>{tab.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Middle Dark Forest Active Tip Panel */}
      <div
        role="tabpanel"
        className="bg-forest px-4 py-12 text-cream sm:px-8 md:py-16 lg:px-[min(5vw,96px)] lg:py-[min(4.2vw,76px)]"
      >
        <div className="mx-auto grid max-w-[1728px] grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-[min(6vw,108px)]">
          {/* Left Panel Headline */}
          <div>
            <div className="flex items-center gap-4 sm:gap-5">
              <span className="text-3xl font-extrabold leading-none text-ochre tabular-nums sm:text-4xl lg:text-[2.75rem]">
                {activeTab.number}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-ochre sm:text-sm">
                {activeTab.eyebrow}
              </span>
            </div>

            <h3 className="mt-4 max-w-[16em] text-balance text-3xl font-extrabold leading-[1.12] text-cream sm:text-4xl lg:mt-5 lg:text-[clamp(2rem,2.65vw,3.1rem)]">
              {activeTab.headline}
            </h3>

            <p className="mt-4 max-w-[46ch] text-sm leading-relaxed text-cream/85 sm:text-base lg:text-[clamp(0.95rem,1.08vw,1.25rem)]">
              {activeTab.description}
            </p>
          </div>

          {/* Right Panel: 3 Hairline-Divided Quick Tips */}
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-cream sm:text-sm">
              Quick Tips
            </p>

            <ul className="mt-4 divide-y divide-cream/40 border-t border-cream/40">
              {activeTab.tips.map((tip) => (
                <li
                  key={tip.title}
                  className="flex items-start gap-3.5 py-5 sm:gap-4 sm:py-6"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-ochre text-forest">
                    <Check className="size-3.5 stroke-[3]" aria-hidden="true" />
                  </span>
                  <p className="text-sm leading-relaxed text-cream/90 sm:text-base lg:text-[clamp(0.95rem,1.12vw,1.28rem)]">
                    <strong className="font-extrabold text-cream">
                      {tip.title}:
                    </strong>{" "}
                    {tip.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Ochre Reminders Band */}
      <div className="bg-ochre px-4 py-12 text-forest sm:px-8 md:py-14 lg:px-[min(5vw,96px)] lg:py-[min(4vw,76px)]">
        <div className="mx-auto max-w-[1728px]">
          {/* Header Row with Paw Mark */}
          <div className="flex items-center gap-4 sm:gap-6">
            <PawPrint
              className="size-12 shrink-0 fill-forest text-forest sm:size-16 lg:size-[72px]"
              aria-hidden="true"
            />
            <div>
              <p className="text-xs font-bold tracking-wide text-forest/85 sm:text-sm lg:text-base">
                Quick Pet Parenting Reminders
              </p>
              <h3 className="mt-1 text-2xl font-extrabold leading-tight text-forest sm:text-3xl lg:text-fluid-title">
                A Few Little Things to Remember.
              </h3>
            </div>
          </div>

          {/* 2x2 Numbered Reminders Grid */}
          <ol className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-10 lg:gap-x-16 lg:gap-y-8">
            {parentingReminders.map((item) => (
              <li key={item.number} className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-forest text-sm font-extrabold text-ochre tabular-nums sm:size-11 sm:text-base">
                  {item.number}
                </span>
                <div>
                  <h4 className="text-base font-extrabold leading-snug text-forest sm:text-lg lg:text-fluid-card">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-sm leading-relaxed text-forest/85 sm:text-base lg:text-fluid-small">
                    {item.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
