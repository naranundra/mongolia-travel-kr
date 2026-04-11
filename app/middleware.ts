import createMiddleware from "next-intl/middleware";

export default createMiddleware({
  locales: ["ko", "mn"],
  defaultLocale: "ko"
});

export const config = {
  matcher: ["/", "/(ko|mn)/:path*"]
};