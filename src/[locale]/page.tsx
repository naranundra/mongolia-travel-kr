"use client";

import Image from "next/image";
import { Search, Menu, Plane, Play, BadgeCheck, CalendarDays, MapPinned } from "lucide-react";
import { useTranslations } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function HomePage() {
  const t = useTranslations("HomePage");
  const whyT= useTranslations("WhyChooseUs");

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6 md:px-20">
        <div className="flex items-center text-2xl font-bold">
          Travel<span className="text-orange-500">Toor</span>
        </div>

        <div className="hidden gap-10 font-medium text-gray-600 md:flex">
          <a href="#" className="border-b-2 border-orange-500 text-black">
            {t("navHome")}
          </a>
          <a href="#" className="transition hover:text-black">
            {t("navAbout")}
          </a>
          <a href="#" className="transition hover:text-black">
            {t("navPackages")}
          </a>
          <a href="#" className="transition hover:text-black">
            {t("navContact")}
          </a>
        </div>

        <div className="flex items-center gap-4">
          <LanguageSwitcher />
          <Search size={20} className="cursor-pointer" />
          <Menu size={24} className="cursor-pointer" />
        </div>
      </nav>

      <main className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-8 pb-20 pt-10 md:px-20 lg:grid-cols-2">
        <div className="relative z-10">
          <h1 className="mb-6 text-6xl font-extrabold leading-tight md:text-7xl">
            {t("title1")}
            <br />
            <span className="relative inline-block">
              {t("title2")}
              <div className="absolute -bottom-2 left-0 h-1 w-full rounded-full bg-orange-500" />
            </span>
            <br />
            {t("title3")}
          </h1>

          <p className="mb-10 max-w-md text-lg text-gray-500">
            {t("subtitle")}
          </p>

          <div className="flex max-w-2xl flex-col items-center gap-6 rounded-3xl border border-gray-100 bg-white p-4 shadow-2xl md:flex-row md:p-6">
            <div className="w-full flex-1 border-b border-gray-100 pb-4 md:border-b-0 md:border-r md:pb-0">
              <p className="mb-1 text-xs font-semibold uppercase text-gray-400">
                {t("locationLabel")}
              </p>
              <p className="font-bold text-gray-800">{t("locationValue")}</p>
            </div>

            <div className="w-full flex-1 border-b border-gray-100 pb-4 md:border-b-0 md:border-r md:pb-0">
              <p className="mb-1 text-xs font-semibold uppercase text-gray-400">
                {t("dateLabel")}
              </p>
              <p className="font-bold text-gray-800">{t("dateValue")}</p>
            </div>

            <div className="w-full flex-1 pb-4 md:pb-0">
              <p className="mb-1 text-xs font-semibold uppercase text-gray-400">
                {t("budgetLabel")}
              </p>
              <p className="font-bold text-gray-800">{t("budgetValue")}</p>
            </div>

            <button className="rounded-2xl bg-orange-500 p-5 text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">
              <Search size={24} />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="absolute -top-10 right-0 text-gray-300 opacity-50">
            <Plane size={100} strokeWidth={0.5} className="rotate-45" />
          </div>

          <div className="grid h-[500px] w-full grid-cols-2 gap-4">
            <div className="col-start-1 row-start-1 h-full">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
                <Image
                  src="/web1.jpg"
                  alt="Mountains"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="col-start-1 row-start-2 h-full">
              <div className="relative h-full w-full overflow-hidden rounded-[2rem]">
                <Image
                  src="/web2.jpg"
                  alt="Lake"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="col-start-2 row-span-2 h-full py-10">
              <div className="relative h-full w-full overflow-hidden rounded-[3rem]">
                <Image
                  src="/web4.jpg"
                  alt="Mongolian Steppe"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <section className="bg-gray-50 py-20 text-center">
        <h2 className="mb-2 font-bold text-orange-500">{t("whyTitle")}</h2>
        <h3 className="text-3xl font-bold">{t("whySubtitle")}</h3>
      </section>
      

      <section className="relative overflow-hidden bg-[#f8f8f8] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 md:px-20 lg:grid-cols-2">
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-[320px] sm:w-[360px] md:w-[400px]">
              <div className="absolute -top-6 left-6 h-full w-full rounded-[2.5rem] bg-gray-200/70" />

              <div className="relative h-[460px] overflow-hidden rounded-[2.5rem] shadow-xl">
                <Image
                  src="/why-trip.jpg"
                  alt={whyT("imageAlt")}
                  fill
                  className="object-cover"
                />

                <button className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white/30 backdrop-blur-md">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-gray-900 shadow-md">
                    <Play size={22} className="ml-1 fill-current" />
                  </div>
                </button>
              </div>

              <div className="absolute -bottom-10 left-1/2 flex w-[240px] -translate-x-1/2 items-center gap-4 rounded-[1.5rem] bg-white/70 px-5 py-4 shadow-lg backdrop-blur-md">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                  <BadgeCheck size={24} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900">
                    {whyT("floatingTitle")}
                  </p>
                  <p className="text-sm text-gray-500">{whyT("floatingSubtitle")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <p className="mb-3 text-lg font-semibold text-orange-500">
              {whyT("eyebrow")}
            </p>

            <h2 className="mb-10 text-4xl font-bold leading-tight md:text-5xl">
              {whyT("titleLine1")} <br className="hidden sm:block" />
              {whyT("titleLine2")}
            </h2>

            <div className="space-y-8">
              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <BadgeCheck className="text-orange-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {whyT("items.0.title")}
                  </h3>
                  <p className="mt-1 text-gray-500">{whyT("items.0.description")}</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <CalendarDays className="text-orange-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {whyT("items.1.title")}
                  </h3>
                  <p className="mt-1 text-gray-500">{whyT("items.1.description")}</p>
                </div>
              </div>

              <div className="flex items-start gap-5">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                  <MapPinned className="text-orange-500" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {whyT("items.2.title")}
                  </h3>
                  <p className="mt-1 text-gray-500">{whyT("items.2.description")}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-10 right-10 hidden md:block">
          <Plane size={34} className="text-gray-700" />
          <svg
            width="140"
            height="120"
            viewBox="0 0 140 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mt-2"
          >
            <path
              d="M120 110C90 120 85 70 110 55C135 40 125 5 90 15C40 30 80 95 35 100C15 102 10 85 18 70"
              stroke="#9CA3AF"
              strokeWidth="2"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </section>
    </div>
  );
}