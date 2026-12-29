"use client";

import ApplicationModal from "@/components/ApplicationModal";
import LockdownOverlay from "@/components/LockdownOverlay";
import { seoPages } from "@/lib/seo-pages";
import { site } from "@/lib/site";
import { usePathname } from "next/navigation";

const marketingPaths = new Set([
  "/",
  "/book",
  ...seoPages.map((page) => `/${page.slug}`),
]);

export default function SiteChrome() {
  const pathname = usePathname() ?? "";
  const isCheckoutSandbox =
    pathname === "/checkout" || pathname.startsWith("/checkout/");

  if (marketingPaths.has(pathname)) return null;

  if (site.lockdown && !isCheckoutSandbox) {
    return <LockdownOverlay />;
  }

  return <ApplicationModal />;
}
