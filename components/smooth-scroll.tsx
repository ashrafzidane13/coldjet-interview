"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const scrollToHash = (hash: string) => {
      const id = hash.slice(1); // Remove the # symbol
      const element = document.getElementById(id);

      if (element) {
        const headerOffset = 80; // Height of fixed header
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    };

    // Handle hash in URL on mount or route change
    if (window.location.hash) {
      // Small delay to ensure page is rendered
      setTimeout(() => {
        scrollToHash(window.location.hash);
      }, 100);
    }

    // Handle clicks on anchor links (same page)
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const link = target.closest("a[href^='#']") as HTMLAnchorElement;

      if (link) {
        const href = link.getAttribute("href");
        if (href && href.startsWith("#")) {
          e.preventDefault();
          scrollToHash(href);
        }
      }
    };

    // Handle hashchange event (browser back/forward)
    const handleHashChange = () => {
      if (window.location.hash) {
        setTimeout(() => {
          scrollToHash(window.location.hash);
        }, 100);
      }
    };

    document.addEventListener("click", handleClick);
    window.addEventListener("hashchange", handleHashChange);

    return () => {
      document.removeEventListener("click", handleClick);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [pathname]);

  return null;
}
