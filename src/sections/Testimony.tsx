/** biome-ignore-all lint/a11y/useButtonType: <explanation> */
import React from "react";

export default function Testimony() {
  return (
    <div className="font-display bg-background-light dark:bg-background-dark">
      <div className="relative flex h-auto min-h-screen w-full flex-col group/design-root overflow-x-hidden">
        <div className="layout-container flex h-full grow flex-col">
          <main className="flex flex-1 justify-center py-5">
            <div className="layout-content-container flex flex-col w-full max-w-5xl flex-1 px-4 md:px-10">
              <div className="flex flex-col items-center gap-8 py-16 md:py-24 font-display bg-[#fcfcfc] dark:bg-[#1a0e0c] rounded-2xl">
                <h2 className="text-[#5e160e] dark:text-[#fcfcfc] text-3xl md:text-4xl font-bold leading-tight tracking-tight text-center">
                  The difference SavedSkin care can make.
                </h2>
                <div className="relative w-full max-w-4xl">
                  <div className="flex overflow-x-hidden relative">
                    <div className="flex-shrink-0 w-full flex flex-col md:flex-row items-center gap-8 p-1">
                      <div className="relative grid grid-cols-2 gap-2 w-full max-w-md">
                        <div className="flex flex-col items-center">
                          <div
                            className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
                            role="img"
                            aria-label="Close-up of a woman's cheek showing hyperpigmentation before using the product."
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCQBZl9nakp-NzK2pl1j_-cwrG9-QZALEIpJQr5VH_ijZA5xeSFGyWh3ZHcG_luFsPfloPi77AnH2qWe6xSeUg9ZJPPVhuLEMKButc2UcaK2W1f42GC5GwHntFmSbQl59zRuaKCSayW4-XYpZvXwsxPIxJOBxy2X7m6987Js7LPuGTt8iJbzSTa1KFEHQjpcQ7YfWf6jZmX1kcPRIhQOqCPliZOKf78V_zvY5VadNNDG3ZfTTBzYZrmxaykTeqd5avIDNPU-ssQ33k")',
                            }}
                          />
                          <span className="mt-2 text-xs font-semibold uppercase tracking-wider gold-gradient-text dark:gold-gradient-text-dark">Before</span>
                        </div>
                        <div className="flex flex-col items-center">
                          <div
                            className="w-full bg-center bg-no-repeat aspect-square bg-cover rounded-xl"
                            role="img"
                            aria-label="The same woman's cheek after using the product, showing a more even and radiant skin tone."
                            style={{
                              backgroundImage:
                                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDfcHONg426FGl9m38KqyFjkEdY4qIilFL_6etOzClsK9VHjJ9Bc62vTeSUtpPMw5sLNdwn9amQynwZy7_Kf9WnOQfYHcWanLUc9CqYMxXvg4yNVEkbosinLqUqLTv_D2QOvq1-K28mUdOt6D9KA4jxm3isYPoqzfn__2xM4FT4PcAAWvUio73go5q7QwWyvUfnzqScERtmlzlXca39zSh3_ZtbWXg6dwfP1IRhi2JJ_9qKRocia36r5VO4Fx9D-iYz3bi6ftDKmVw")',
                            }}
                          />
                          <span className="mt-2 text-xs font-semibold uppercase tracking-wider gold-gradient-text dark:gold-gradient-text-dark">After</span>
                        </div>
                      </div>
                      <div className="flex flex-col gap-4 text-center md:text-left md:w-2/3">
                        <p className="text-xl md:text-2xl font-medium text-[#5e160e] dark:text-[#fcfcfc]">
                          "My skin tone has never been so even! The dark spots I've had for years have faded dramatically."
                        </p>
                        <div className="flex flex-col items-center md:items-start gap-2">
                          <p className="text-sm font-semibold text-[#5e160e] dark:text-[#fcfcfc]">Aisha B.</p>
                          <div className="flex items-center gap-4">
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 dark:bg-teal-900/50 px-2 py-0.5 text-xs font-medium text-teal-700 dark:text-teal-300">
                              <span className="material-symbols-outlined !text-sm">verified</span>
                              Verified Customer
                            </span>
                            <span className="text-sm text-[#5e160e] dark:text-[#fcfcfc]">🇬🇧 London, UK</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="absolute inset-0 flex items-center justify-between">
                    <button className="flex items-center justify-center size-10 md:size-12 rounded-full bg-white/50 dark:bg-black/20 hover:bg-white dark:hover:bg-black/40 backdrop-blur-sm shadow-md transition-colors -ml-5 md:-ml-6">
                      <span className="material-symbols-outlined text-[#5e160e] dark:text-white">chevron_left</span>
                    </button>
                    <button className="flex items-center justify-center size-10 md:size-12 rounded-full bg-white/50 dark:bg-black/20 hover:bg-white dark:hover:bg-black/40 backdrop-blur-sm shadow-md transition-colors -mr-5 md:-mr-6">
                      <span className="material-symbols-outlined text-[#5e160e] dark:text-white">chevron_right</span>
                    </button>
                  </div>
                </div>
                <div className="flex justify-center gap-2 mt-4">
                  <button className="size-2 rounded-full bg-[#5e160e] dark:bg-[#fcfcfc] transition-all"></button>
                  <button className="size-2 rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 transition-all"></button>
                  <button className="size-2 rounded-full bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500 transition-all"></button>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}