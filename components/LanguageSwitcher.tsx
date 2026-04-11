"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const locales = [
  { code: "ko", label: "KO" },
  { code: "mn", label: "MN" }
];

export default function LanguageSwitcher() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  const currentLocale = segments[0];
  const restPath = segments.slice(1).join("/");

  return (
    <div className="flex items-center gap-2">
      {locales.map((locale) => {
        const href = restPath
          ? `/${locale.code}/${restPath}`
          : `/${locale.code}`;

        return (
          <Link
            key={locale.code}
            href={href}
            className={`rounded-lg px-3 py-1 text-sm font-semibold transition ${
              currentLocale === locale.code
                ? "bg-orange-500 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {locale.label}
          </Link>
        );
      })}
    </div>
  );
}