import React from "react";
import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-sm border-b border-black/10 dark:border-white/10">
      <div className="flex items-center justify-between whitespace-nowrap px-4 sm:px-8 lg:px-10 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-4 text-black dark:text-white">
          <div className="size-6 text-primary" aria-hidden>
            <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M44 4H30.6666V17.3334H17.3334V30.6666H4V44H44V4Z" fill="currentColor"></path>
            </svg>
          </div>
          <h2 className="text-xl font-bold leading-tight tracking-[-0.015em]">SavedSkin</h2>
        </div>

        <nav className="hidden md:flex flex-1 justify-end gap-8 text-black dark:text-white">
          <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="/">Home</Link>
          <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="/shop">Shop</Link>
          <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="/about">About</Link>
          <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="/learn">Learn</Link>
          <Link className="text-sm font-medium leading-normal hover:text-primary transition-colors" href="/contact">Contact</Link>
        </nav>

        <div className="hidden md:flex gap-2">
          {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
          <button className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-primary text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity">
            <span className="truncate">Sign In</span>
          </button>
          {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-black/5 dark:bg-white/10 text-black dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-black/10 dark:hover:bg-white/20 transition-colors" aria-label="Open cart">
            <span className="material-symbols-outlined text-xl">shopping_cart</span>
          </button>
        </div>

        <div className="md:hidden">
          {/** biome-ignore lint/a11y/useButtonType: <explanation> */}
          <button className="flex max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 bg-black/5 dark:bg-white/10 text-black dark:text-white gap-2 text-sm font-bold leading-normal tracking-[0.015em] min-w-0 px-2.5 hover:bg-black/10 dark:hover:bg-white/20 transition-colors" aria-label="Open menu">
            <span className="material-symbols-outlined text-2xl">menu</span>
          </button>
        </div>
      </div>
    </header>
  );
}