import Image from "next/image";
import {
  AEROPRO_STATS,
  COLD_JET_BASE_URL,
  COLD_JET_IMAGES,
} from "../lib/aeropro";
import Link from "next/link";

export function Hero() {
  return (
    <section
      id="overview"
      className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:items-center"
    >
      <div className="space-y-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
          Dry Ice Blasting · Industrial Cleaning
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
          AeroPro X7
          <span className="block text-blue-600">
            Non-abrasive dry ice blasting, inspired by Cold Jet.
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-gray-600 sm:text-base">
          The AeroPro X7 is a conceptual dry ice blasting system that takes
          inspiration from Cold Jet&apos;s{" "}
          <Link
            href={COLD_JET_BASE_URL}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-blue-500/60 decoration-2 underline-offset-4 hover:text-blue-700"
          >
            industry-leading dry ice technology
          </Link>
          . Deliver non-toxic, non-abrasive, waste-free cleaning across your
          most demanding production lines.
        </p>

        <div className="flex flex-wrap gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm shadow-blue-500/40 transition-all duration-300 hover:bg-blue-700 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/50"
          >
            Request a demo
          </Link>
          <Link
            href="#specifications"
            className="inline-flex items-center justify-center rounded-full border border-gray-300 px-6 py-3 text-sm font-medium text-gray-700 transition-all duration-300 hover:border-blue-500 hover:text-blue-700 hover:scale-105 hover:bg-blue-50"
          >
            View technical specs
          </Link>
        </div>

        <dl className="mt-6 grid grid-cols-3 gap-4 rounded-2xl border border-gray-200 bg-gray-50 p-4 text-xs transition-all duration-300 hover:border-green-300 hover:shadow-md sm:text-sm">
          {AEROPRO_STATS.map((stat, index) => (
            <div
              key={stat.label}
              className="space-y-1"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <dt className="text-gray-600 transition-colors duration-300">
                {stat.label}
              </dt>
              <dd className="text-lg font-semibold text-green-600   sm:text-xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="group relative">
        <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-linear-to-tr from-blue-500/20 via-green-500/10 to-transparent blur-3xl transition-all duration-500 group-hover:blur-[40px]" />
        <div className="overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 shadow-xl shadow-blue-900/20 transition-all duration-300 group-hover:border-blue-300 group-hover:shadow-blue-900/30">
          <Image
            src={COLD_JET_IMAGES.aeroSeries}
            alt="Aero series dry ice blasting products"
            width={750}
            height={432}
            className="h-full w-full object-cover"
            priority
            unoptimized
          />
        </div>
        <div className="mt-3 text-xs text-gray-500">
          Imagery and theme inspired by Cold Jet&apos;s dry ice blasting and
          production solutions.
        </div>
      </div>
    </section>
  );
}
