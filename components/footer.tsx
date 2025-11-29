"use client";

import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import { Phone, Instagram, Facebook, Twitter, Linkedin, Youtube, MessageCircleQuestion } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// TikTok Icon Component
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg
    className={className}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
  </svg>
);

const services = [
  "E-ticaret",
  "E-ihracat",
  "Trendyol Danışmanlık",
  "UGC & Influencer Marketing",
  "Mentörlük",
  "SEO & GEO",
  "E-ticaret Sitesi Tasarımı",
];

const businessPartners = [
  "Sipay",
  "Kargola",
  "JivoChat",
  "Sopyo",
];

const companyLinks = [
  "Hakkımızda",
  "Kariyer",
  "Fırsatlar",
  "İş ortakları",
  "Pickeve Partner",
  "İletişim",
];

// Avatar görselleri - placeholder olarak kullanılabilir
const teamAvatars = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces",
];

const socialLinks = [
  { name: "Instagram", icon: Instagram, href: "#" },
  { name: "TikTok", icon: TikTokIcon, href: "#" },
  { name: "Facebook", icon: Facebook, href: "#" },
  { name: "X", icon: Twitter, href: "#" },
  { name: "LinkedIn", icon: Linkedin, href: "#" },
  { name: "YouTube", icon: Youtube, href: "#" },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#1A1A1A] text-white">
      <MaxWidthWrapper>
        <div className="py-12 lg:py-16">
          {/* Ana Footer İçeriği */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
            {/* Sol: İletişim Bölümü */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-2">
                  <MessageCircleQuestion className="h-5 w-5" />
                  <h3 className="text-lg font-semibold">
                    Sorularınız mı var? Biz Buradayız.
                  </h3>
                </div>
                
                {/* Team Avatars */}
                <div className="flex -space-x-2">
                  {teamAvatars.map((avatar, index) => (
                    <div
                      key={index}
                      className="relative h-10 w-10 overflow-hidden rounded-full border-2 border-[#1A1A1A] ring-2 ring-[#1A1A1A]"
                    >
                      <Image
                        src={avatar}
                        alt={`Team member ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="40px"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Telefon Butonu */}
              <Link
                href="tel:08502592326"
                className="inline-flex items-center gap-2 rounded-lg bg-[#2A2A2A] px-4 py-3 text-sm font-medium transition-colors hover:bg-[#333333]"
              >
                <Phone className="h-4 w-4" />
                <span>(0850) 259 23 26</span>
              </Link>
            </div>

            {/* Hizmetler */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">Hizmetler</h3>
              <ul className="flex flex-col gap-3">
                {services.map((service, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {service}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* İş Ortakları */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">İş Ortakları</h3>
              <ul className="flex flex-col gap-3">
                {businessPartners.map((partner, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {partner}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Pickeve */}
            <div className="flex flex-col gap-4">
              <h3 className="text-lg font-semibold">Pickeve</h3>
              <ul className="flex flex-col gap-3">
                {companyLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href="#"
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sosyal Medya İkonları */}
          <div className="mt-12 border-t border-white/10 pt-8">
            <div className="flex flex-wrap items-center justify-center gap-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.name}
                    href={social.href}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#2A2A2A] text-gray-300 transition-all hover:bg-[#333333] hover:text-white"
                    aria-label={social.name}
                  >
                    <Icon className={social.name === "TikTok" ? "h-5 w-5" : "h-5 w-5"} />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </footer>
  );
}

