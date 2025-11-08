import React from "react";

export default function AboutSavedSkin() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="relative flex min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="flex flex-1 justify-center">
            <div className="layout-content-container flex w-full flex-col max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
              

              <main className="flex-grow">
                <div className="py-16 md:py-24">
                  <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 md:gap-16">
                    <div className="flex flex-col gap-6 text-left">
                      <h1 className="text-5xl font-black leading-tight tracking-tighter md:text-6xl text-dark-burgundy">
                        More than correction, it’s care.
                      </h1>
                      <p className="text-base font-normal leading-relaxed text-dark-burgundy/80 dark:text-text-dark/80">
                        Discover our line of sustainable, gentle, and effective skincare, thoughtfully formulated by experts for the unique needs of melanin-rich skin. Born from a desire to see ourselves reflected in the world of luxury skincare, we believe in nurturing your skin's health, not just correcting its flaws.
                      </p>
                      <div className="mt-2">
                        {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
                        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-wide">
                          <span className="truncate">Explore the Collection</span>
                        </button>
                      </div>
                    </div>
                    <div className="flex justify-center items-center">
                      <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] lg:w-[480px] lg:h-[480px]">
                        <div
                          className="w-full h-full bg-center bg-no-repeat aspect-square bg-cover rounded-full"
                          role="img"
                          aria-label="Warm, professional photo of the brand's founder with a gentle smile"
                          style={{
                            backgroundImage:
                              'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBFGxEfTGDwtBanHGttbVkWeVjmRDorzRarP9DuPqn_f6JFHJ0EZR6o4em9CYQCarYqmmJZh0znFk6CYTqUI7dytZMoaSIwj6wqv7glpFK-X1O2kL7UzYrVPWAb47PVw3L7TDoAPPBM1SMNR80CSob2j52_ZvAzr2hENUWOHruknq6k0jV0SbZmardPuTB0WgpecRjKb68VcPX491RC-Qh5IOaP4QeBrPlowPOIrtm-LuMXCtRggZ48HmdnERXF8MbSVOnqWPop61A")',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="py-12 md:py-16">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { icon: "cruelty_free", title: "Cruelty-Free" },
                      { icon: "verified_user", title: "Dermatologist-Tested" },
                      { icon: "eco", title: "Sustainable Sourcing" },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="flex flex-1 gap-4 items-center rounded-lg border border-dark-burgundy/10 dark:border-white/10 bg-transparent dark:bg-background-dark p-4 text-dark-burgundy"
                      >
                        <span className="material-symbols-outlined text-2xl text-primary">
                          {item.icon}
                        </span>
                        <h2 className="text-base font-bold leading-tight">{item.title}</h2>
                      </div>
                    ))}
                  </div>
                </div>
              </main>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}