/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import React from "react";

export default function Hero() {
  return (
    <div className="relative flex min-h-screen w-full flex-col font-display bg-secondary-a text-off-black">
      

      <main className="flex-grow">
        <div className="flex h-screen flex-col md:flex-row">
          <div className="flex w-full flex-1 items-center bg-secondary-a p-6 pt-24 md:p-12 lg:p-20">
            <div className="mx-auto flex w-full max-w-md flex-col justify-center gap-8">
              <div className="flex flex-col gap-4 text-left">
                <h1 className="font-serif text-4xl font-bold leading-tight text-off-black lg:text-5xl">
                  Your skin is not stubborn. You just need the right care.
                </h1>
                <p className="text-base font-normal leading-normal text-off-black/80">
                  Unlock the secrets to radiant, healthy skin with our free
                  guide, specially crafted for melanin-rich skin. Get the expert
                  advice you've been searching for.
                </p>
              </div>
              <div className="flex w-full flex-col items-start gap-4 sm:flex-row">
                <input
                  className="h-12 w-full flex-1 rounded-lg border border-off-black/20 bg-white px-4 text-base font-normal leading-normal text-off-black placeholder:text-off-black/50 focus:border-primary focus:outline-none"
                  placeholder="Enter your email address"
                  type="email"
                />
                <button className="hidden h-12 w-full min-w-[84px] cursor-pointer items-center justify-center overflow-hidden rounded-lg bg-primary px-5 text-base font-bold leading-normal tracking-wide text-white transition-opacity hover:opacity-90 sm:w-auto">
                  <span className="truncate">Get Guide</span>
                </button>
              </div>
            </div>
          </div>
          <div className="relative h-1/2 w-full md:h-full md:w-1/2">
            <div
              className="absolute inset-0 bg-center bg-no-repeat bg-cover"
              role="img"
              aria-label="A collage of diverse individuals with healthy, glowing melanin-rich skin, smiling and looking confident."
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuA4nsgotkiZqJx6cYJkPeIu5iGc9j51-Zp2M5g0wGFjaIOfwO1rGFrc2Z3eV4DObQWft4GD0gyIeOFyDdHSQHZSMM9DGGbNOLoeBABCZXAj18xj-YndHGHXyG-atUPX5YStYE7yn-B0AlvwA7R2li0dNW5cDcizXQWF-pRUswd8HwwK9fDLdghGbanmeDMMkuBcAPDj1W1PdsK0bz9kRbFxbniuYzBSNqCjjfbHg9lvK_YRtdElRJf6fjPbKdOK43ZRaqZrDjJ_JFY")',
              }}
            />
          </div>
        </div>
      </main>

      <div className="slide-in-bottom">
        <button className="flex w-72 max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-full h-14 px-6 gap-3 bg-primary text-white shadow-lg transition-transform hover:scale-105 text-base font-bold leading-normal tracking-[0.015em]">
          <span className="truncate">Get the Free Guide Now</span>
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}
