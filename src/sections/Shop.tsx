/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import React from "react";

export default function Shop() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">

          <main className="flex-1">
            <section className="py-16 sm:py-20 lg:py-24">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-6 lg:flex-row items-center">
                  <div
                    className="w-full lg:w-1/2 aspect-[4/3] bg-center bg-no-repeat bg-cover rounded-xl"
                    role="img"
                    aria-label="Close-up of a skincare product bottle on a neutral background"
                    style={{
                      backgroundImage:
                        'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBtdw2KaYNFJEiI0qrCiyLdz30i6yC8wwtPFxBdx3e56AVHCEM2E7z1Bgq_OYTDvrMMCgwyspee87xiiamssS-9FPIhcpN2SI7vuq9ZWojc_wKD9T_QjR5xXpYbEunHDQkaDnLftGv7JAIptHMdVNA__65s01gKw28oHMmnFSAatP7MXWLKKPRhutwASwGxth2YuPHQDAMjiXUlJxjWNohq93vfYsd0Wd1TGNzNOrkzGXdMJE0gsDit3xpsyuTKgmRB1RuVvNtje10")',
                    }}
                  />
                  <div className="flex flex-col gap-6 lg:w-1/2 lg:pl-12">
                    <div className="flex flex-col gap-2 text-left">
                      <h1 className="text-black dark:text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl lg:text-6xl">
                        Skincare for Melanin-Rich Skin
                      </h1>
                      <h2 className="text-black/70 dark:text-white/70 text-base font-normal leading-normal sm:text-lg">
                        Discover products designed to nourish, balance, and awaken your natural glow. Embrace your skin with confidence.
                      </h2>
                    </div>
                    <button className="flex min-w-[84px] max-w-[480px] w-fit cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-primary text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                      <span className="truncate">Explore Products</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-16 sm:py-20 lg:py-24 bg-black/5 dark:bg-white/5">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="text-black dark:text-white text-3xl font-bold leading-tight tracking-[-0.015em] text-center mb-12 sm:text-4xl">
                  Meet Your New Routine
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                  <div className="flex flex-col bg-[#fcfcfc] dark:bg-background-dark rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-video bg-cover"
                      role="img"
                      aria-label="Product shot of HARMONY skincare bottle against a minimalist backdrop"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCxCTrloirE-745B97DowwUj0V20yXjM87bPzbP1XzmuloBznF3J7Tl8QknK3dD-QH-g8ug73d3MQvB5K3zzyKmtCg8vqaKowr422a7dUsvZVgpGJHPwJNjfYefQDsubjONBioCPdFCN6QlLVLMQc7ZFj5uLX5WxNG9PGv7KomkQ_77YFuMaPjSrjuiTv67Rvg_ZV8N2VgbgiA0X5C6xku-Oj90cQGBUNZVzwAdZHCRJIZOvoLRq9v_HjlHXxqK5AtyzQJ_ttYcNA0")',
                      }}
                    />
                    <div className="flex flex-col items-start gap-4 p-6 flex-grow">
                      <div className="w-full">
                        <div className="flex justify-between items-baseline">
                          <p className="text-[#5e160e] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">HARMONY</p>
                          <p className="text-[#5e160e] dark:text-white/70 text-lg font-medium leading-normal">$45.00</p>
                        </div>
                        <p className="text-[#d8c6b8] dark:text-white/60 text-base font-normal leading-normal mt-2">
                          A balancing and calming formula designed to soothe and even your skin tone.
                        </p>
                      </div>
                      <ul className="text-black/60 dark:text-white/60 text-base font-normal leading-normal list-none space-y-1">
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Reduces inflammation</li>
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Evens skin tone</li>
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Calms irritation</li>
                      </ul>
                      <button className="flex mt-auto w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#9b271a] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">Shop HARMONY on WhatsApp</span>
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col bg-[#fcfcfc] dark:bg-background-dark rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                    <div
                      className="w-full bg-center bg-no-repeat aspect-video bg-cover"
                      role="img"
                      aria-label="Product shot of AWAKEN skincare bottle against a minimalist backdrop"
                      style={{
                        backgroundImage:
                          'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBZM28Xp0Kox55PecQEjflrzEiqQ0V38fJhbL675YT5nD1tLoWBEAkulphRQYAJfwRzh-3hPXEo66YTQd-78HNl1HgSGljALZg6UShjUEEQd91leL7LTj4gC68uE3Gc0pKaipVuBYui7_I26uA_fJN-KSqOtY1JpSAxZ3AbdbpSnkyQOR0h1KhA6wE7GPojYxPzcVBO4XaJmTPmg17MF9WKtHNolY6ctDgO6WsLsaYpLtGou66J7sonAZ6zgTIPZ2nBN7TuH8JuknI")',
                      }}
                    />
                    <div className="flex flex-col items-start gap-4 p-6 flex-grow">
                      <div className="w-full">
                        <div className="flex justify-between items-baseline">
                          <p className="text-[#5e160e] dark:text-white text-2xl font-bold leading-tight tracking-[-0.015em]">AWAKEN</p>
                          <p className="text-[#5e160e] dark:text-white/70 text-lg font-medium leading-normal">$52.00</p>
                        </div>
                        <p className="text-[#d8c6b8] dark:text-white/60 text-base font-normal leading-normal mt-2">
                          A brightening and revitalizing serum that boosts radiance and fades hyperpigmentation.
                        </p>
                      </div>
                      <ul className="text-black/60 dark:text-white/60 text-base font-normal leading-normal list-none space-y-1">
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Fades hyperpigmentation</li>
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Boosts radiance</li>
                        <li className="flex items-center gap-2"><span className="material-symbols-outlined text-[#9b271a] text-lg">check_circle</span>Revitalizes skin</li>
                      </ul>
                      <button className="flex mt-auto w-full max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#9b271a] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
                        <span className="truncate">Shop AWAKEN on WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
}