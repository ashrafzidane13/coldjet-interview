import Image from "next/image";
import Link from "next/link";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center transition-transform duration-300 hover:scale-105"
          >
            <Image
              src="/coldjet-logo.svg"
              alt="Cold Jet logo"
              width={140}
              height={36}
              className="h-8 w-auto"
              priority
            />
          </Link>
          <span className="rounded-full border border-blue-500/40 bg-blue-50 px-3 py-1 text-xs font-medium tracking-wide text-blue-700 transition-all duration-300 hover:border-blue-600 hover:bg-blue-100 hover:scale-105">
            AeroPro X7
          </span>
        </div>
        <nav className="hidden items-center gap-8 text-sm text-gray-700 md:flex">
          <Link
            href="/#overview"
            className="transition-all duration-300 hover:text-blue-600 hover:scale-105"
          >
            Overview
          </Link>
          <Link
            href="/#applications"
            className="transition-all duration-300 hover:text-blue-600 hover:scale-105"
          >
            Applications
          </Link>
          <Link
            href="/#specifications"
            className="transition-all duration-300 hover:text-blue-600 hover:scale-105"
          >
            Specifications
          </Link>
          <Link
            href="/#sustainability"
            className="transition-all duration-300 hover:text-blue-600 hover:scale-105"
          >
            Sustainability
          </Link>
          <Link
            href="/#contact"
            className="transition-all duration-300 hover:text-blue-600 hover:scale-105"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
