import Link from "next/link";
import { COLD_JET_BASE_URL } from "../lib/aeropro";

export function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-6 text-xs text-gray-600 sm:flex-row sm:items-center sm:justify-between">
        <p>
          Concept UI inspired by{" "}
          <Link
            href={COLD_JET_BASE_URL}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline underline-offset-4"
          >
            Cold Jet
          </Link>{" "}
          dry ice blasting &amp; production solutions.
        </p>
        <p className="text-gray-500">
          Front-end craft challenge · Next.js App Router · Responsive layout
        </p>
      </div>
    </footer>
  );
}
