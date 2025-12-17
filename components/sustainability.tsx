import Image from "next/image";
import { COLD_JET_BASE_URL, COLD_JET_IMAGES } from "../lib/aeropro";
import Link from "next/link";
import { FeatureCard } from "./feature-card";

export function Sustainability() {
  return (
    <section
      id="sustainability"
      className="mt-16 grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center"
    >
      <div className="space-y-4">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
          Circular Economy
        </p>
        <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          Powered by recycled CO₂, designed for a cleaner future
        </h2>
        <p className="text-sm text-gray-600 sm:text-base">
          Following the principles showcased on{" "}
          <Link
            href={COLD_JET_BASE_URL}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-blue-500/60 decoration-2 underline-offset-4"
          >
            Cold Jet&apos;s sustainability content
          </Link>
          , AeroPro X7 utilizes recycled CO₂ transformed into dry ice pellets.
          When the dry ice sublimates, it returns to gas, leaving no secondary
          waste.
        </p>
        <div className="grid gap-4 text-xs sm:grid-cols-2 sm:text-sm">
          <FeatureCard
            title="Non-toxic &amp; non-abrasive"
            description="Eliminate harsh solvents and media that authorities classify as toxic waste in traditional cleaning methods."
            variant="green"
          />
          <FeatureCard
            title="No secondary waste stream"
            description="Dry ice sublimates on impact, so you only remove the contaminant from your line—nothing extra to transport or landfill."
            variant="blue"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div className="group overflow-hidden rounded-3xl border border-gray-200 bg-gray-50 transition-all duration-300 hover:border-green-300 hover:shadow-lg">
          <Image
            src={COLD_JET_IMAGES.generalEquipmentCleaning}
            alt="Dry ice blasting for general equipment cleaning"
            width={800}
            height={450}
            className="h-full w-full object-cover"
            unoptimized
          />
        </div>
        <p className="text-xs text-gray-500">
          Imagery inspired by Cold Jet&apos;s on-site dry ice production and
          cold chain management solutions.
        </p>
      </div>
    </section>
  );
}
