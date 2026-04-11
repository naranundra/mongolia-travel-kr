"use client";

import Image from "next/image";
import { Search, Menu, Plane, Play, BadgeCheck, CalendarDays, MapPinned, ArrowLeft, ArrowRight, Phone, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { ChevronLeft, ChevronRight, Star, Clock3, Users, MapPin } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export default function HomePage() {
  const t = useTranslations("HomePage");
  const whyT= useTranslations("WhyChooseUs");
  const destinationsT = useTranslations("PopularDestinations");
  const aboutT = useTranslations("AboutSection");
  const testimonialT = useTranslations("TestimonialsSection");
  const footerT = useTranslations("FooterSection");

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-8 py-6 md:px-20">
        <div className="flex items-center text-2xl font-bold">
          Adventure <span className="text-orange-500"> Trip to Mongolia </span>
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
      



      <section className="relative overflow-hidden bg-[#f8f8f8] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 md:px-20 lg:grid-cols-2">
          <div className="relative flex justify-center lg:justify-start">
            <div className="relative w-[320px] sm:w-[360px] md:w-[400px]">
              <div className="absolute -top-6 left-6 h-full w-full rounded-[2.5rem] bg-gray-200/70" />

              <div className="relative h-[460px] overflow-hidden rounded-[2.5rem] shadow-xl">
                <Image
                  src="/web3.jpg"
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




      <section className="relative overflow-hidden bg-[#f8f8f8] py-24">
        <div className="mx-auto max-w-7xl px-8 md:px-20">
          <div className="mb-14">
            <p className="mb-3 text-lg font-semibold text-orange-500">
              {destinationsT("eyebrow")}
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              {destinationsT("titleLine1")}{" "}
              <span className="text-orange-400">{destinationsT("titleHighlight")}</span>
            </h2>
          </div>

          <div className="relative">
            <button className="absolute left-[-20px] top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-orange-400 text-white shadow-lg md:flex">
              <ChevronLeft size={24} />
            </button>

            <button className="absolute right-[-20px] top-1/2 z-10 hidden h-14 w-14 -translate-y-1/2 items-center justify-center rounded-full bg-orange-400 text-white shadow-lg md:flex">
              <ChevronRight size={24} />
            </button>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
              <div className="overflow-hidden rounded-[2rem] bg-white shadow-md shadow-gray-200/70 transition hover:-translate-y-1">
                <div className="relative h-[280px]">
                  <Image
                    src="/desti1.jpg"
                    alt={destinationsT("items.0.imageAlt")}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="px-6 pb-6 pt-5">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm shadow">
                    <Star size={14} className="fill-orange-400 text-orange-400" />
                    <span className="font-medium text-gray-700">
                      {destinationsT("items.0.rating")}
                    </span>
                    <span>😍</span>
                  </div>

                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    {destinationsT("items.0.title")}
                  </h3>

                  <p className="mb-5 text-sm text-gray-500">
                    <span className="font-bold text-orange-500">
                      {destinationsT("items.0.price")}
                    </span>{" "}
                    / {destinationsT("perPerson")}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Clock3 size={16} />
                      <span>{destinationsT("items.0.duration")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{destinationsT("items.0.group")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{destinationsT("items.0.location")}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] bg-white shadow-md shadow-gray-200/70 transition hover:-translate-y-1">
                <div className="relative h-[280px]">
                  <Image
                    src="/desti2.jpg"
                    alt={destinationsT("items.1.imageAlt")}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="px-6 pb-6 pt-5">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm shadow">
                    <Star size={14} className="fill-orange-400 text-orange-400" />
                    <span className="font-medium text-gray-700">
                      {destinationsT("items.1.rating")}
                    </span>
                    <span>😍</span>
                  </div>

                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    {destinationsT("items.1.title")}
                  </h3>

                  <p className="mb-5 text-sm text-gray-500">
                    <span className="font-bold text-orange-500">
                      {destinationsT("items.1.price")}
                    </span>{" "}
                    / {destinationsT("perPerson")}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Clock3 size={16} />
                      <span>{destinationsT("items.1.duration")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{destinationsT("items.1.group")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{destinationsT("items.1.location")}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="overflow-hidden rounded-[2rem] bg-white shadow-md shadow-gray-200/70 transition hover:-translate-y-1">
                <div className="relative h-[280px]">
                  <Image
                    src="/desti3.jpg"
                    alt={destinationsT("items.2.imageAlt")}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="px-6 pb-6 pt-5">
                  <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-sm shadow">
                    <Star size={14} className="fill-orange-400 text-orange-400" />
                    <span className="font-medium text-gray-700">
                      {destinationsT("items.2.rating")}
                    </span>
                    <span>😍</span>
                  </div>

                  <h3 className="mb-2 text-2xl font-bold text-gray-900">
                    {destinationsT("items.2.title")}
                  </h3>

                  <p className="mb-5 text-sm text-gray-500">
                    <span className="font-bold text-orange-500">
                      {destinationsT("items.2.price")}
                    </span>{" "}
                    / {destinationsT("perPerson")}
                  </p>

                  <div className="flex flex-wrap items-center gap-5 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <Clock3 size={16} />
                      <span>{destinationsT("items.2.duration")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={16} />
                      <span>{destinationsT("items.2.group")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{destinationsT("items.2.location")}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 flex items-center justify-center gap-4">
              <span className="h-5 w-5 rounded-full bg-orange-400 shadow-md shadow-orange-200" />
              <span className="h-3 w-3 rounded-full bg-orange-300" />
              <span className="h-3 w-3 rounded-full bg-orange-300" />
            </div>
          </div>
        </div>
      </section>





      <section className="relative overflow-hidden bg-[#f8f8f8] py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-8 md:px-20 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-lg font-semibold text-orange-500">
              {aboutT("eyebrow")}
            </p>

            <h2 className="mb-6 text-4xl font-bold leading-tight md:text-6xl">
              {aboutT("titleLine1")}
              <br />
              {aboutT("titleLine2")}
            </h2>

            <p className="mb-10 max-w-xl text-lg leading-8 text-gray-600">
              {aboutT("description")}
            </p>

            <button className="rounded-[1.7rem] bg-orange-400 px-10 py-5 text-2xl font-semibold text-white shadow-[0_20px_40px_rgba(251,146,60,0.28)] transition hover:bg-orange-500">
              {aboutT("button")}
            </button>

            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
              <div>
                <p className="text-5xl font-bold text-gray-900">
                  {aboutT("stats.0.value")}
                </p>
                <p className="mt-3 text-lg leading-8 text-gray-600">
                  {aboutT("stats.0.labelLine1")}
                  <br />
                  {aboutT("stats.0.labelLine2")}
                </p>
              </div>

              <div>
                <p className="text-5xl font-bold text-gray-900">
                  {aboutT("stats.1.value")}
                </p>
                <p className="mt-3 text-lg leading-8 text-gray-600">
                  {aboutT("stats.1.labelLine1")}
                  <br />
                  {aboutT("stats.1.labelLine2")}
                </p>
              </div>

              <div>
                <p className="text-5xl font-bold text-gray-900">
                  {aboutT("stats.2.value")}
                </p>
                <p className="mt-3 text-lg leading-8 text-gray-600">
                  {aboutT("stats.2.labelLine1")}
                  <br />
                  {aboutT("stats.2.labelLine2")}
                </p>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="relative w-[340px] sm:w-[400px] md:w-[460px]">
              <div className="absolute -top-7 -left-7 h-full w-full rounded-[2.8rem] bg-gray-200/70" />

              <div className="relative h-[520px] overflow-hidden rounded-[2.8rem] shadow-xl">
                <Image
                  src="/about-mongolia.jpg"
                  alt={aboutT("imageAlt")}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>




      <section className="relative overflow-hidden bg-[#f8f8f8] py-24">
        <div className="mx-auto max-w-7xl px-8 md:px-20">
          <div className="mb-14">
            <p className="mb-3 text-lg font-semibold text-orange-500">
              {testimonialT("eyebrow")}
            </p>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl">
              {testimonialT("title")}
            </h2>
          </div>

          <div className="relative min-h-[620px]">
            <div className="pointer-events-none absolute right-[25%] top-0 hidden md:block">
              <Plane size={34} className="text-gray-700" />
              <svg
                width="240"
                height="170"
                viewBox="0 0 240 170"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="mt-2"
              >
                <path
                  d="M205 10C170 30 145 65 175 85C205 105 220 65 150 70C90 75 70 135 120 145C150 151 165 132 150 115"
                  stroke="#9CA3AF"
                  strokeWidth="2"
                  strokeDasharray="7 7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div className="absolute right-6 top-36 z-20 hidden items-center gap-4 md:flex">
              <button className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-400 text-white shadow-[0_14px_30px_rgba(251,146,60,0.3)] transition hover:bg-orange-500">
                <ArrowLeft size={24} />
              </button>

              <button className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-orange-400 bg-white text-orange-400 shadow-[0_14px_30px_rgba(0,0,0,0.06)] transition hover:bg-orange-50">
                <ArrowRight size={24} />
              </button>
            </div>

            <div className="relative pt-4">
              <div className="relative z-10 w-full max-w-[330px] sm:max-w-[380px]">
                <div className="absolute -top-6 left-6 h-full w-full rounded-[2.5rem] bg-gray-200/70" />
                <div className="relative h-[470px] overflow-hidden rounded-[2.5rem] shadow-xl">
                  <Image
                    src="/testimonial-person.jpg"
                    alt={testimonialT("imageAlt")}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="relative z-20 mt-8 w-full rounded-[2.2rem] bg-white px-8 py-10 shadow-[0_20px_50px_rgba(0,0,0,0.08)] md:absolute md:left-[300px] md:top-[120px] md:mt-0 md:max-w-[720px] md:px-14 md:py-14 lg:left-[330px]">
                <div className="absolute left-0 top-10 hidden h-[140px] w-2 rounded-r-full bg-orange-400 md:block" />

                <h3 className="text-3xl font-bold text-gray-900">
                  {testimonialT("name")}
                </h3>

                <p className="mt-2 text-2xl font-medium text-orange-500">
                  {testimonialT("role")}
                </p>

                <p className="mt-8 max-w-2xl text-lg leading-9 text-gray-600">
                  {testimonialT("quote")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      <section className="bg-[#f8f8f8] pt-24">
        <div className="mx-auto max-w-7xl px-8 md:px-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-4xl font-bold leading-tight text-gray-900 md:text-6xl">
              {footerT("newsletterTitleLine1")}
              <br />
              {footerT("newsletterTitleLine2")}
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
              {footerT("newsletterDescription")}
            </p>

            <form className="mx-auto mt-10 flex max-w-2xl flex-col gap-4 rounded-[1.6rem] bg-orange-200/70 p-3 shadow-sm sm:flex-row">
              <input
                type="email"
                placeholder={footerT("emailPlaceholder")}
                className="h-16 flex-1 rounded-[1.2rem] bg-transparent px-6 text-lg text-gray-800 placeholder:text-white/90 outline-none"
              />
              <button
                type="submit"
                className="h-16 rounded-[1.2rem] bg-orange-400 px-8 text-lg font-semibold text-white transition hover:bg-orange-500"
              >
                {footerT("subscribeButton")}
              </button>
            </form>
          </div>

          <footer className="mt-24 rounded-t-[2.5rem] bg-orange-400 px-8 py-16 text-white shadow-[0_-20px_60px_rgba(0,0,0,0.08)] md:px-16">
            <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
              <div>
                <h3 className="text-4xl font-bold">
                  
                  Adventure<span className="text-white/90">Trip to Mongolia</span>
                </h3>

                <p className="mt-6 max-w-xs text-base leading-7 text-white/90">
                  {footerT("brandDescription")}
                </p>

                <div className="mt-8 flex items-center gap-6">
                  <a href="#" aria-label="Facebook" className="text-3xl font-bold">
                    f
                  </a>
                  <a href="#" aria-label="Twitter" className="text-3xl font-bold">
                    𝕏
                  </a>
                  <a href="#" aria-label="LinkedIn" className="text-3xl font-bold">
                    in
                  </a>
                </div>
              </div>

              <div>
                <h4 className="text-3xl font-semibold">{footerT("servicesTitle")}</h4>
                <ul className="mt-6 space-y-3 text-lg text-white/90">
                  <li>{footerT("services.0")}</li>
                  <li>{footerT("services.1")}</li>
                  <li>{footerT("services.2")}</li>
                  <li>{footerT("services.3")}</li>
                  <li>{footerT("services.4")}</li>
                </ul>
              </div>

              <div>
                <h4 className="text-3xl font-semibold">{footerT("galleryTitle")}</h4>
                <div className="mt-6 grid grid-cols-3 gap-3">
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer1.jpg"
                      alt={footerT("galleryAlt.0")}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer2.jpg"
                      alt={footerT("galleryAlt.1")}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer3.jpg"
                      alt={footerT("galleryAlt.2")}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer4.jpg"
                      alt={footerT("galleryAlt.3")}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer5.jpg"
                      alt={footerT("galleryAlt.4")}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="relative h-16 overflow-hidden rounded-xl">
                    <Image
                      src="/footer6.jpg"
                      alt={footerT("galleryAlt.5")}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-3xl font-semibold">{footerT("contactTitle")}</h4>

                <div className="mt-6 space-y-5 text-lg text-white/90">
                  <div className="flex items-start gap-3">
                    <MapPin size={22} className="mt-1 shrink-0" />
                    <p>{footerT("contact.address")}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone size={22} className="shrink-0" />
                    <p>{footerT("contact.phone")}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Mail size={22} className="shrink-0" />
                    <p>{footerT("contact.email")}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-10 text-center text-base text-white/90">
              {footerT("copyright")}
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}