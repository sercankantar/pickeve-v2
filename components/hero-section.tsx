"use client";

import {
  Calendar,
  Phone,
  Sparkles,
  Stars,
  Headphones,
  ShieldCheck,
  Computer,
  Cpu,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import Image from "next/image";

const cards = [
  {
    id: "loris",
    rowSpan: 3,
    colSpan: 2,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763691680/pickeve-4_kopyas%C4%B1_jjl6jp.gif",
  },
  {
    id: "abbate",
    rowSpan: 2,
    colSpan: 2,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763692695/pickeve-6_yaq8z2.gif",
  },
  {
    id: "mai",
    rowSpan: 7,
    colSpan: 1,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763693839/pickeve-app_siiwxe.gif",
  },
  {
    id: "chakra",
    rowSpan: 1,
    colSpan: 3,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763690644/Otomasyon_zgjd1f.gif",
  },
  {
    id: "tiffany",
    rowSpan: 3,
    colSpan: 1,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763689073/pickeve-2_kopyas%C4%B1_ardqxj.gif",
  },
  {
    id: "paulmark",
    rowSpan: 3,
    colSpan: 1,
    src: "https://res.cloudinary.com/dipiizvm5/image/upload/v1763688120/pickeve-3_kopyas%C4%B1_4_oppikd.gif",
  },
];

export function HeroSection() {
  return (
    <section className="bg-white py-14 text-black dark:bg-[#1F1F1F] dark:text-white lg:py-20">
      <MaxWidthWrapper>
        <div className="flex w-full flex-col items-center justify-between gap-14 xl:flex-row">
          {/* Sol taraf */}
          <div className="flex w-full max-w-[780px] flex-col gap-8 xl:max-w-[380px]">
            <div className="flex flex-col gap-4 text-center xl:text-left">
              <h1 className="text-2xl font-medium leading-11 text-balance text-black min-[460px]:text-3xl dark:text-white sm:text-4xl">
                <span className="font-normal">Dijitalleşmeye</span>{" "}
                <br className="hidden xl:block" />
                <span
                  className="relative inline-block rounded-lg bg-[#FFFABE] px-1 pb-1 text-black"
                  style={{
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "left center",
                    display: "inline",
                    backgroundSize: "100% 100%",
                  }}
                >
                  Hazır Mısınız?
                </span>
              </h1>
              <p className="text-base text-gray-700 sm:text-lg dark:text-gray-200">
                Pickeve'le şimdi harekete geçin, dijitalde büyümeye başlayın! 🚀
              </p>
            </div>

            <div className="grid w-full grid-cols-2 gap-2 sm:gap-4">
              <div className="relative w-full">
                <Button className="h-11 w-full gap-2 bg-[#FFFABE] text-black hover:bg-[#f5ed93]">
                  <Calendar className="size-4" />
                  Toplantı Planla
                </Button>
              </div>
              <Button
                variant="outline"
                className="h-11 gap-2 border border-black/20 bg-transparent text-black shadow-xs hover:bg-black/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
              >
                <Phone className="size-4" />
                Sizi Arayalım
              </Button>
            </div>
          </div>

          {/* Sağ taraf */}
          <div className="mx-auto grid h-[740px] w-full max-w-[780px] grid-cols-1 items-stretch gap-5 sm:h-[330px] sm:grid-cols-11 xl:max-w-none">
            {/* Sol blok */}
            <div className="col-span-1 grid min-h-0 grid-cols-2 gap-5 sm:col-span-6">
              <div className="grid min-h-0 w-full grid-rows-7 gap-6">
                <div className="row-span-3 min-h-0">
                  <HeroMedia src={cards[0].src} alt="Reference video 1" />
                </div>
                <div className="row-span-2 flex min-h-0 items-center justify-center">
                  <div className="m-auto flex w-full max-w-32 items-center justify-center rounded-xl border border-gray-200 bg-gray-100 py-5 dark:border-[#302f2f] dark:bg-[#302f2f]">
                    <Sparkles className="size-6 text-gray-600 dark:text-[#f9f4fc]" />
                  </div>
                </div>
                <div className="row-span-2 min-h-0">
                  <HeroMedia src={cards[1].src} alt="Reference video 2" />
                </div>
              </div>
              <div className="grid min-h-0 w-full">
                <div className="min-h-0">
                  <HeroMedia src={cards[2].src} alt="Reference video 3" />
                </div>
              </div>
            </div>

            {/* Sağ blok */}
            <div className="col-span-1 grid min-h-0 w-full grid-rows-4 gap-4 sm:col-span-5">
              <div className="row-span-1 grid grid-cols-4 gap-6">
                <div className="col-span-1 min-h-0">
                  <div className="flex h-full items-center justify-center rounded-xl border border-gray-200 bg-gray-100 p-6 dark:border-[#302f2f] dark:bg-[#302f2f]">
                    <Cpu className="size-6 text-gray-600 dark:text-[#f9f4fc]" />
                  </div>
                </div>
                <div className="col-span-3 min-h-0">
                  <HeroMedia src={cards[3].src} alt="Reference video 4" />
                </div>
              </div>

              <div className="row-span-3 grid grid-cols-2 gap-5">
                <div className="col-span-1 grid min-h-0 grid-rows-5 gap-5">
                  <div className="row-span-3 min-h-0">
                    <HeroMedia src={cards[4].src} alt="Reference video 5" />
                  </div>
                  <div className="row-span-2 flex min-h-0 items-center justify-center">
                    <div className="mx-auto flex w-fit items-center justify-center rounded-xl border border-gray-200 bg-gray-100 p-6 dark:border-[#302f2f] dark:bg-[#302f2f]">
                      <Computer className="size-6 text-gray-600 dark:text-[#f9f4fc]" />
                    </div>
                  </div>
                </div>
                <div className="col-span-1 grid min-h-0 grid-rows-5 gap-5">
                  <div className="row-span-2 min-h-0">
                    <div className="mx-auto flex w-2/3 items-center justify-center rounded-xl border border-gray-200 bg-gray-100 p-6 dark:border-[#302f2f] dark:bg-[#302f2f]">
                      <ShieldCheck className="size-6 text-gray-600 dark:text-[#f9f4fc]" />
                    </div>
                  </div>
                  <div className="row-span-3 min-h-0">
                    <HeroMedia src={cards[5].src} alt="Reference video 6" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

function HeroMedia({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  // GIF dosyaları için unoptimized kullan
  const isGif = src.toLowerCase().endsWith('.gif') || src.includes('.gif');
  
  if (isGif) {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-xl">
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>
    );
  }
  
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl">
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 100vw, 50vw"
      />
    </div>
  );
}

