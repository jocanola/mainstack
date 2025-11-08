/** biome-ignore-all lint/performance/noImgElement: <explanation> */
/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import React from "react";

export default function Problem() {
  return (
    <div className="bg-background-light dark:bg-background-dark font-display text-dark-burgundy dark:text-brand-white">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 md:px-10 lg:px-20 xl:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[1280px] flex-1">
              

              <main className="flex-grow">
                <div className="@container">
                  <div className="flex flex-col gap-10 px-4 py-10 md:py-20 @[960px]:flex-row @[960px]:items-center @[960px]:gap-16">
                    <div className="w-full @[960px]:w-1/2 flex justify-center items-center">
                      <img
                        className="w-full max-w-md aspect-square object-cover rounded-xl"
                        alt="An abstract artistic illustration representing a gradient of diverse skin tones in a minimalist and elegant style"
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuD597O4x8_QwcXw7z9xDZ7sUvpGIEjtqLpv6tn2IMeX-AlbSe0uf_J6bRwpsuvZH71uV8aZgeNWQ4AmgyfUV_C4aExsjwbW_-l0551QCNkboBGTUIjJUbVdRxFzOyzLmW_X4yHXdkt0NjhLjhM0wY1HH8kYVZjyPaKEtFlKBLb2R6-QnI-P0lb8PX88v6Ty39C1_-h_azGm8pCm5H-FrWGFS8dnbRfpbOZZXqJFOECTeMj2LRS3VoUl_bvT8SKS6jfEePeFfH3vb8k"
                      />
                    </div>
                    <div className="flex flex-col gap-6 w-full @[960px]:w-1/2 @[960px]:justify-center">
                      <div className="flex flex-col gap-4 text-left">
                        <h1 className="text-dark-burgundy dark:text-brand-white text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:leading-tight">
                          Why Melanin Matters in Hyperpigmentation.
                        </h1>
                        <p className="text-dark-burgundy/80 dark:text-brand-white/80 text-base font-normal leading-relaxed @[480px]:text-lg">
                          Learn how inflammation and melanin production interact
                          differently in darker skin tones, leading to
                          post-inflammatory hyperpigmentation (PIH). Our
                          science-backed formulas are designed to restore
                          balance and reveal your natural radiance.
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-primary text-brand-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                          <span className="truncate">Discover the Science</span>
                        </button>
                        <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-6 bg-dark-burgundy/10 dark:bg-brand-white/10 text-dark-burgundy dark:text-brand-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-dark-burgundy/20 dark:hover:bg-brand-white/20 transition-colors">
                          <span className="truncate">Shop Products</span>
                        </button>
                      </div>
                    </div>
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
