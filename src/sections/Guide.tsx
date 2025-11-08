/** biome-ignore-all lint/a11y/noSvgWithoutTitle: <explanation> */
/** biome-ignore-all lint/suspicious/noArrayIndexKey: <explanation> */
import React from "react";

export default function Guide() {
  return (
    <div className="font-display bg-guide-background-light dark:bg-background-dark text-text-light dark:text-text-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <div className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col max-w-[960px] flex-1">
              <main className="flex-1">
                <div className="@container">
                  <div className="flex flex-col gap-6 px-4 py-10 @[480px]:gap-8 @[864px]:flex-row">
                    <div className="relative w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl @[480px]:h-auto @[480px]:min-w-[400px] @[864px]:w-full overflow-hidden group">
                      {/** biome-ignore lint/performance/noImgElement: <explanation> */}
                      <img
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        alt="A woman with glowing, melanin-rich skin smiling softly."
                        src="https://lh3.googleusercontent.com/aida-public/AB6AXuCmS4SW-od2h56PASQc7ckoPrc3a0VY-zrdoDG39QAODEHB_c_uU7ZRSHBNwkogmMPWupUeNBWKeTM50zyH5R4uDKc45yAlkzBKgp1Md-U1ky0kHVWHiDFITlxncgCkWOqhch-adKudSuOq7P29Oo79cxC5mo0eV_eiezZU_mNQWJQIctC-69biwCOKfjIAsJ6ds3w_IGAn2ZIPv6dGZNIa0tI1d9PJpQu9WGe8uabjy_TGUVHXbRcGK7F0Kb5TfUIK-QQEQKaMBsE"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <div className="w-16 h-16 @[480px]:w-20 @[480px]:h-20 bg-white/30 backdrop-blur-sm rounded-full flex items-center justify-center cursor-pointer transition-colors hover:bg-white/50">
                          <span
                            className="material-symbols-outlined text-transparent bg-clip-text bg-gradient-to-br from-[#a1812e] via-[#cdab54] to-[#f4de8b]"
                            style={{
                              fontSize: 48,
                              fontVariationSettings:
                                "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24",
                            }}
                          >
                            play_arrow
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-6 @[480px]:min-w-[400px] @[480px]:gap-8 @[864px]:justify-center">
                      <div className="flex flex-col gap-2 text-left">
                        <h1 className="text-4xl font-black leading-tight tracking-[-0.033em] @[480px]:text-5xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] text-dark-burgundy">
                          Your free video guide to achieving healthy skin.
                        </h1>
                        <h2 className="text-sm font-normal leading-normal @[480px]:text-base @[480px]:font-normal @[480px]:leading-normal text-muted-light dark:text-muted-dark">
                          Unlock the secrets to a radiant complexion with our
                          expert-led video guide. Learn the best ingredients,
                          routines, and tips specifically for melanin-rich skin.
                        </h2>
                      </div>
                      {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
                      <button className="flex min-w-[84px] w-full @[480px]:w-auto max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                        <span className="truncate">Get the Free Guide</span>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-10 px-4 py-10 @container">
                  <div className="flex flex-col gap-4 text-center items-center">
                    <h2 className="text-[32px] font-bold leading-tight tracking-light @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px] text-dark-burgundy">
                      What you'll learn
                    </h2>
                    <p className="text-base font-normal leading-normal max-w-[720px] text-muted-light dark:text-muted-dark">
                      Our guide is packed with actionable advice to help you
                      build a skincare routine that works for you.
                    </p>
                  </div>
                  <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4 p-0">
                    {[
                      "Understanding your skin type",
                      "Key ingredients for melanin-rich skin",
                      "Building a simple & effective routine",
                      "Common myths debunked",
                    ].map((title, idx) => (
                      // biome-ignore lint/suspicious/noArrayIndexKey: <explanation>
                      <div
                        key={idx}
                        className="flex flex-1 gap-3 rounded-xl border border-border-light dark:border-border-dark bg-card-light dark:bg-card-dark p-4 flex-col"
                      >
                        <div className="text-primary">
                          <span className="material-symbols-outlined">
                            check_circle
                          </span>
                        </div>
                        <div className="flex flex-col gap-1">
                          <h3 className="text-base font-bold leading-tight text-dark-burgundy">
                            {title}
                          </h3>
                          <p className="text-sm font-normal leading-normal text-muted-light dark:text-muted-dark">
                            {idx === 0 &&
                              "Identify your unique skin needs to choose the right products."}
                            {idx === 1 &&
                              "Discover the powerful ingredients that will make your skin glow."}
                            {idx === 2 &&
                              "Create a daily and nightly routine that's easy to follow and delivers results."}
                            {idx === 3 &&
                              "We'll separate fact from fiction so you can care for your skin with confidence."}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="@container bg-primary/10 dark:bg-primary/20 rounded-xl my-10">
                  <div className="flex flex-col justify-center items-center gap-6 px-4 py-10 @[480px]:gap-8 @[480px]:px-10 @[480px]:py-20">
                    <div className="flex flex-col gap-2 text-center">
                      <h2 className="text-[32px] font-bold leading-tight tracking-light @[480px]:text-4xl @[480px]:font-black @[480px]:leading-tight @[480px]:tracking-[-0.033em] max-w-[720px]">
                        Ready for radiant skin?
                      </h2>
                      <p className="text-base font-normal leading-normal max-w-[720px] text-muted-light dark:text-muted-dark">
                        Enter your email to get instant access to the free video
                        guide.
                      </p>
                    </div>
                    <div className="flex w-full justify-center">
                      <label className="flex flex-col min-w-40 h-14 w-full max-w-[480px] flex-1 @[480px]:h-16">
                        <div className="flex w-full flex-1 items-stretch rounded-lg h-full">
                          <input
                            className="flex w-full min-w-0 flex-1 resize-none overflow-hidden rounded-lg text-text-light dark:text-text-dark focus:outline-none border-none bg-card-light dark:bg-card-dark h-full placeholder:text-muted-light dark:placeholder:text-muted-dark px-4 rounded-r-none border-r-0 pr-2 text-sm font-normal leading-normal @[480px]:text-base"
                            placeholder="Enter your email address"
                            type="email"
                          />
                          <div className="flex items-center justify-center rounded-r-lg border-l-0 border-none bg-card-light dark:bg-card-dark pr-2">
                            {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
                            <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 @[480px]:h-12 @[480px]:px-5 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] @[480px]:text-base @[480px]:font-bold @[480px]:leading-normal @[480px]:tracking-[0.015em]">
                              <span className="truncate">Get Access</span>
                            </button>
                          </div>
                        </div>
                      </label>
                    </div>
                  </div>
                </div>
              </main>

              <footer className="flex flex-col gap-6 px-5 py-10 text-center @container border-t border-border-light dark:border-border-dark">
                <div className="flex flex-wrap items-center justify-center gap-6 @[480px]:flex-row @[480px]:justify-center">
                  <a
                    className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal min-w-40"
                    href="#contact"
                  >
                    Contact
                  </a>
                  <a
                    className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal min-w-40"
                    href="#privacy-policy"
                  >
                    Privacy Policy
                  </a>
                  <a
                    className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal min-w-40"
                    href="#terms-of-service"
                  >
                    Terms of Service
                  </a>
                </div>
                <div className="flex flex-wrap justify-center gap-4">
                  {/** biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                  {/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
                  <a
                    className="text-muted-light dark:text-muted-dark hover:text-primary"
                    href="#contact"
                  >
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        height="20"
                        rx="5"
                        ry="5"
                        width="20"
                        x="2"
                        y="2"
                      ></rect>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
                    </svg>
                  </a>
                  {/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
                  {/** biome-ignore lint/a11y/useValidAnchor: <explanation> */}
                  <a
                    className="text-muted-light dark:text-muted-dark hover:text-primary"
                    href="#contact"
                  >
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 3.3 4.9 3.3 9.7v.2c0 1.5-.4 3.6-1.3 5.4c-.7 1.3-1.6 2.3-2.2 2.6c-1.3.6-3.1.5-3.9-.3c-.8-.8-1.4-1.9-1.4-3.2c0-1.9.5-3.5 1.4-5.2c.8-1.5 1.8-3.1 2.6-4.8c.2-.4.1-.7-.2-1c-.3-.3-.6-.4-1-.2c-1.2.7-2.5 1.7-3.9 2.8c-2.3 1.7-4.8 3.5-7.3 5.4c-2.1 1.6-4 3-5.2 3.7c-1.2.7-2.4 1.3-3.2 1.3c-.6 0-1.1-.3-1.3-.8c-.2-.5-.1-1.1.2-1.7c.3-.6.7-1.3 1.3-2.1c.5-.8 1.1-1.6 1.8-2.6c2.3-3.2 5.1-6.8 8.1-10.4c1.2-1.4 2.4-2.7 3.4-3.7c1-1 2-1.8 2.8-2.3c.9-.5 1.7-.8 2.4-.8c.7 0 1.4.2 2 .5c.6.3 1.1.8 1.5 1.5c.3.7.4 1.4.2 2.1c-.2.7-.5 1.3-.9 1.8z"></path>
                    </svg>
                  </a>
                  {/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
                  <a
                    className="text-muted-light dark:text-muted-dark hover:text-primary"
                    href="#contact"
                  >
                    {/** biome-ignore lint/a11y/noSvgWithoutTitle: <explanation> */}
                    <svg
                      fill="none"
                      height="24"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      width="24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                    </svg>
                  </a>
                </div>
                <p className="text-muted-light dark:text-muted-dark text-base font-normal leading-normal">
                  © 2024 SavedSkin. All rights reserved.
                </p>
              </footer>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
