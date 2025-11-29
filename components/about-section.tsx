"use client";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import Image from "next/image";

// Örnek projeler - sonradan değiştirilebilir
const projects = [
  {
    id: 1,
    title: "Otomasyon",
    description: "Pazarlama sürecinizi otomatikleştirin. Popup, SMS ve e-postalar ile dönüşümünüzü artırın.",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop",
    width: "70", // İlk satır %70
  },
  {
    id: 2,
    title: "Segment",
    description: "ikas Segment ile kârlı müşteri gruplarını kolayca bulun. Kişiselleştirilmiş kampanyalarla gelirinizi artırın ve işinizi büyütün.",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    width: "30", // İlk satır %30
  },
  {
    id: 3,
    title: "SMS ve E-Posta",
    description: "ikas ile yüksek dönüşüm sağlayan SMS'ler ve e-postalar oluşturmak için kişiselleştirilebilir şablonları kullanın.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    width: "30", // İkinci satır %30
  },
  {
    id: 4,
    title: "Popup",
    description: "ikas ile etkili pop-up'lar oluşturun ve dönüşüm oranlarınızı artırın.",
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop",
    width: "70", // İkinci satır %70
  },
];

export function AboutSection() {
  return (
    <section className="border-t border-black/10 bg-white py-14 text-black dark:border-white/10 dark:bg-[#1F1F1F] dark:text-white lg:py-20">
      <MaxWidthWrapper>
        <div className="flex flex-col gap-12">
          {/* Başlık ve açıklama */}
          <div className="flex flex-col gap-4 text-center">
            <h2 className="text-2xl font-medium leading-11 text-balance text-black min-[460px]:text-3xl dark:text-white sm:text-4xl lg:text-5xl">
              <span className="font-normal">Biz Kimiz ve</span>{" "}
              <span
                className="relative inline-block rounded-lg bg-[#FFFABE] px-1 pb-1 text-black"
                style={{
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "left center",
                  display: "inline",
                  backgroundSize: "100% 100%",
                }}
              >
                Neler Yapıyoruz?
              </span>
            </h2>
            <p className="mx-auto max-w-2xl text-base text-gray-700 dark:text-gray-300 sm:text-lg">
              Dijital dünyada markanızı öne çıkaran çözümler sunuyoruz. 
              Web tasarımından mobil uygulamalara, dijital pazarlamadan e-ticaret çözümlerine kadar geniş bir yelpazede hizmet veriyoruz.
            </p>
          </div>

          {/* Projeler Grid */}
          <div className="flex flex-col gap-6">
            {/* İlk Satır: 70-30 */}
            <div className="flex flex-col gap-6 sm:flex-row">
              {projects.slice(0, 2).map((project) => (
                <div
                  key={project.id}
                  className={`group flex h-[400px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg dark:border-[#302f2f] dark:bg-[#2A2A2A] sm:h-[480px] ${
                    project.width === "70"
                      ? "w-full sm:w-[70%]"
                      : "w-full sm:w-[30%]"
                  }`}
                >
                  {/* Proje Bilgileri */}
                  <div className="flex flex-col gap-3 p-6 sm:p-8">
                    <h3 className="text-xl font-medium text-black dark:text-white sm:text-2xl lg:text-3xl">
                      {project.title}
                    </h3>
                    <p className="text-base leading-relaxed text-gray-700 dark:text-gray-200 sm:text-lg">
                      {project.description}
                    </p>
                  </div>

                  {/* Proje Görseli - Alta alındı */}
                  <div className="relative flex-1 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* İkinci Satır: 30-70 */}
            <div className="flex flex-col gap-6 sm:flex-row">
              {projects.slice(2, 4).map((project) => (
                <div
                  key={project.id}
                  className={`group flex h-[400px] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg dark:border-[#302f2f] dark:bg-[#2A2A2A] sm:h-[480px] ${
                    project.width === "70"
                      ? "w-full sm:w-[70%]"
                      : "w-full sm:w-[30%]"
                  }`}
                >
                  {/* Proje Bilgileri */}
                  <div className="flex flex-col gap-3 p-6 sm:p-8">
                    <h3 className="text-xl font-medium text-black dark:text-white sm:text-2xl lg:text-3xl">
                      {project.title}
                    </h3>
                    <p className="text-base leading-relaxed text-gray-700 dark:text-gray-200 sm:text-lg">
                      {project.description}
                    </p>
                  </div>

                  {/* Proje Görseli - Alta alındı */}
                  <div className="relative flex-1 w-full overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 33vw"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}

