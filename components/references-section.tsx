"use client";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";

const brands = [
  "Lescon",
  "Ipos Steel",
  "Modasoft",
  "LORIS PARFUM",
  "GOOD YEAR",
  "NY&TOMATO",
  "VİVENSMODA",
  "pierre cardin PARIS",
  "Bambi",
  "bueno",
];

export function ReferencesSection() {
  // Logoları iki kez tekrarlayarak infinite scroll efekti için
  const duplicatedBrands = [...brands, ...brands];

  return (
    <section className="border-t border-black/10 bg-white py-14 text-black dark:border-white/10 dark:bg-[#1F1F1F] dark:text-white lg:py-20">
      <MaxWidthWrapper>
        <div className="flex flex-col gap-8">
          {/* Başlık ve alt başlık */}
          <div className="flex flex-col gap-2 text-center">
            <h2 className="text-2xl font-medium leading-11 text-balance text-black min-[460px]:text-3xl dark:text-white sm:text-4xl lg:text-5xl">
              
                Referanslarımız
             
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 sm:text-lg">
              Markaların tercihi olmaktan gurur duyuyoruz.
            </p>
          </div>

          {/* Yatay scroll logolar */}
          <div className="relative overflow-hidden py-4">
            {/* Gradient mask'lar */}
            <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-white to-transparent dark:from-[#1F1F1F]"></div>
            <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-white to-transparent dark:from-[#1F1F1F]"></div>

            {/* Scroll container */}
            <div className="flex w-full gap-4 overflow-x-hidden">
              {/* İlk set */}
              <div className="flex animate-scroll gap-4 will-change-transform">
                {duplicatedBrands.map((brand, index) => (
                  <div
                    key={`brand-1-${index}`}
                    className="flex min-w-[200px] items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-8 py-6 text-center shadow-sm transition-all hover:shadow-md dark:border-[#302f2f] dark:bg-[#2A2A2A] sm:min-w-[240px]"
                  >
                    <span className="text-lg font-medium text-gray-800 dark:text-gray-200 sm:text-xl">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>

              {/* İkinci set (seamless infinite scroll için) */}
              <div className="flex animate-scroll gap-4 will-change-transform" aria-hidden="true">
                {duplicatedBrands.map((brand, index) => (
                  <div
                    key={`brand-2-${index}`}
                    className="flex min-w-[200px] items-center justify-center rounded-xl border border-gray-200 bg-gray-50 px-8 py-6 text-center shadow-sm transition-all hover:shadow-md dark:border-[#302f2f] dark:bg-[#2A2A2A] sm:min-w-[240px]"
                  >
                    <span className="text-lg font-medium text-gray-800 dark:text-gray-200 sm:text-xl">
                      {brand}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

