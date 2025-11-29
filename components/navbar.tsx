"use client";

import * as React from "react";
import { Menu, Calendar, Phone, ChevronDown, Lightbulb, X, ChevronRight, FileText, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MaxWidthWrapper } from "@/components/max-width-wrapper";
import Link from "next/link";
import Image from "next/image";

const menuItems = [
  {
    label: "Pickeve",
    hasDropdown: true,
    href: "#",
  },
  {
    label: "Hizmetlerimiz",
    hasDropdown: true,
    href: "#",
  },
  {
    label: "Geliştirmelerimiz",
    hasDropdown: false,
    href: "#",
  },
  {
    label: "Referanslar",
    hasDropdown: false,
    href: "#",
  },
  {
    label: "Akademi",
    hasDropdown: false,
    href: "#",
  },
  {
    label: "İletişim",
    hasDropdown: false,
    href: "#",
  },
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full bg-white text-black dark:bg-[#1F1F1F] dark:text-white">
      {/* Üst Bar - Mobilde gizli, masaüstünde görünür */}
      <div className="hidden bg-white py-2 dark:bg-[#1F1F1F] lg:block">
        <MaxWidthWrapper>
          <div className="flex items-center justify-between text-sm text-black dark:text-[#FFFABE]">
            <span>Pickeve ile tanışmaya hazır mısın?</span>
            <div className="flex items-center gap-4">
              <span className="h-4 w-px bg-black/20 dark:bg-white/20" />
              <Button
                variant="ghost"
                size="sm"
                className="h-auto gap-2 p-0 text-black hover:bg-transparent hover:text-gray-700 dark:text-[#FFFABE] dark:hover:text-white"
                asChild
              >
                <Link href="#toplanti">
                  <Calendar className="size-4" />
                  <span>Toplantı Planla</span>
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="h-auto gap-2 p-0 text-black hover:bg-transparent hover:text-gray-700 dark:text-[#FFFABE] dark:hover:text-white"
                asChild
              >
                <Link href="#arayalim">
                  <Phone className="size-4" />
                  <span>Sizi Arayalım</span>
                </Link>
              </Button>
            </div>
          </div>
        </MaxWidthWrapper>
      </div>

      {/* Ana Navbar */}
      <div className="border-b border-black/10 dark:border-white/10">
        <MaxWidthWrapper>
          <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center" aria-label="Pickeve ana sayfa">
            <Image
              src={theme === "dark" ? "/pickevee.png" : "/pickevee-lightmode.png"}
              alt="Pickeve"
              width={320}
              height={100}
              priority
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Menu */}
          <nav className="hidden items-center gap-6 lg:flex">
            {menuItems.map((item) =>
              item.hasDropdown ? (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-gray-600 hover:text-black dark:text-gray-300 dark:hover:text-white">
                    {item.label}
                    <ChevronDown className="size-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="border border-black/10 bg-white text-black dark:border-white/10 dark:bg-[#2A2A2A] dark:text-white">
                    <DropdownMenuItem className="text-black focus:bg-black/10 focus:text-black dark:text-white dark:focus:bg-white/10 dark:focus:text-white">
                      Menu Item 1
                    </DropdownMenuItem>
                    <DropdownMenuItem className="text-black focus:bg-black/10 focus:text-black dark:text-white dark:focus:bg-white/10 dark:focus:text-white">
                      Menu Item 2
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-gray-600 transition-colors hover:text-black dark:text-gray-300 dark:hover:text-white"
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA Button */}
          <div className="hidden items-center gap-3 lg:flex">
            <Button className="bg-[#FFFABE] text-black hover:bg-[#f5ed93]">
              Ücretsiz Analiz Alın
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="text-black hover:bg-black/10 dark:text-white dark:hover:bg-white/10"
              aria-label="Dark mode toggle"
            >
              <Lightbulb
                className={`size-5 transition-colors ${
                  theme === "dark" ? "text-white" : "text-black"
                }`}
              />
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center gap-4 lg:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-black dark:text-white">
                  <Menu className="size-6" />
                  <span className="sr-only">Menüyü aç</span>
                </Button>
              </SheetTrigger>
              <SheetContent 
                side="top" 
                className="inset-0 h-screen w-screen max-w-none border-0 bg-white p-0 text-black dark:bg-[#1F1F1F] dark:text-white [&_button[data-slot='sheet-close']]:hidden"
              >
                <SheetHeader className="sr-only">
                  <SheetTitle>Mobil Menü</SheetTitle>
                </SheetHeader>
                <div className="flex h-full flex-col">
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-black/10 p-4 dark:border-white/10">
                    <div className="flex items-center gap-3">
                      {/* Logo */}
                      <Link href="/" className="flex items-center" aria-label="Pickeve ana sayfa" onClick={() => setIsMobileMenuOpen(false)}>
                        <Image
                          src={theme === "dark" ? "/pickevee.png" : "/pickevee-lightmode.png"}
                          alt="Pickeve"
                          width={120}
                          height={40}
                          priority
                          className="h-10 w-auto"
                        />
                      </Link>
                      {/* Dark Mode Toggle - Logo yanında */}
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={toggleTheme}
                        className="h-10 w-10 border-black/20 text-black hover:bg-black/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                        aria-label="Dark mode toggle"
                      >
                        <Lightbulb className="size-5" />
                      </Button>
                      <p className="hidden text-xs text-gray-600 sm:block dark:text-gray-300">
                        Pickeve ile dijitalleşmek çok kolay!
                      </p>
                    </div>
                    {/* Close Button - Sağda */}
                    <SheetClose asChild>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-10 w-10 border-black/20 text-black hover:bg-black/10 dark:border-white/20 dark:text-white dark:hover:bg-white/10"
                      >
                        <X className="size-5" />
                      </Button>
                    </SheetClose>
                  </div>
                  {/* Tagline - Mobilde ayrı satır */}
                  <div className="border-b border-black/10 px-4 pb-2 dark:border-white/10 sm:hidden">
                    <p className="text-xs text-gray-600 dark:text-gray-300">
                      Pickeve ile dijitalleşmek çok kolay!
                    </p>
                  </div>

                  {/* Navigation Links */}
                  <nav className="flex-1 overflow-y-auto p-4">
                    <div className="flex flex-col">
                      {menuItems.map((item) => (
                        <div key={item.label}>
                          <Link
                            href={item.href}
                            className="flex items-center justify-between border-b border-black/10 py-4 text-base font-medium text-black transition-colors hover:text-gray-700 dark:border-white/10 dark:text-white dark:hover:text-gray-300"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            <span>{item.label}</span>
                            {item.hasDropdown ? (
                              <ChevronDown className="size-5" />
                            ) : (
                              <ChevronRight className="size-5" />
                            )}
                          </Link>
                        </div>
                      ))}
                    </div>

                    {/* Mid Section - Team Avatars and Slogan */}
                    <div className="relative mt-8 flex flex-col items-center justify-center rounded-2xl bg-[#FFFABE] px-6 py-8 dark:bg-[#FFFABE]">
                      {/* Semi-circular arc with avatars */}
                      <div className="relative mb-6 flex -space-x-3">
                        {[
                          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
                          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces",
                          "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
                          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
                          "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces",
                          "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=faces",
                        ].map((avatar, index) => (
                          <div
                            key={index}
                            className="relative h-12 w-12 overflow-hidden rounded-full border-2 border-[#FFFABE] ring-2 ring-[#FFFABE]"
                          >
                            <Image
                              src={avatar}
                              alt={`Team member ${index + 1}`}
                              fill
                              className="object-cover"
                              sizes="48px"
                            />
                          </div>
                        ))}
                      </div>
                      {/* Slogan */}
                      <div className="text-center">
                        <p className="text-base text-black dark:text-black">
                          Dijital Dünyada{" "}
                          <span className="font-bold">Tüm Adımlarınızda Yanınızdayız!</span>
                        </p>
                      </div>
                    </div>

                    {/* Bottom Buttons */}
                    <div className="mt-8 space-y-3 pb-6">
                      <Button
                        className="w-full bg-[#FFFABE] text-black hover:bg-[#f5ed93] dark:bg-[#FFFABE] dark:text-black"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <FileText className="mr-2 size-4" />
                        Ücretsiz Analiz Alın
                      </Button>
                      <Button
                        variant="outline"
                        className="w-full border-black/20 bg-white text-black hover:bg-black/10 dark:border-white/20 dark:bg-[#2A2A2A] dark:text-white dark:hover:bg-white/10"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <Phone className="mr-2 size-4" />
                        Sizi Arayalım
                      </Button>
                    </div>
                  </nav>

                  
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
        </MaxWidthWrapper>
      </div>
    </header>
  );
}

