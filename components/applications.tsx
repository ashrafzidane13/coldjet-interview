import {
  AEROPRO_APPLICATIONS,
  AEROPRO_INDUSTRIES,
  COLD_JET_BASE_URL,
} from "../lib/aeropro";
import Link from "next/link";
import { IndustryBadge } from "./industry-badge";
import { ApplicationCard } from "./application-card";

export function Applications() {
  return (
    <section id="applications" className="mt-16 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
            Built for your critical applications
          </h2>
          <p className="max-w-xl text-sm text-gray-600 sm:text-base">
            Inspired by Cold Jet&apos;s solutions for{" "}
            <span className="font-medium">
              plastics &amp; composites, automotive, food &amp; beverage,
              medical equipment
            </span>{" "}
            and more (
            <Link
              href={COLD_JET_BASE_URL}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-blue-500/60 decoration-2 underline-offset-4"
            >
              source
            </Link>
            ).
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs text-gray-600">
          {AEROPRO_INDUSTRIES.map((industry) => (
            <IndustryBadge key={industry} industry={industry} />
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {AEROPRO_APPLICATIONS.map((application) => (
          <ApplicationCard
            key={application.id}
            title={application.title}
            description={application.description}
            features={application.features}
            imageSrc={application.imageSrc}
            imageAlt={application.imageAlt}
          />
        ))}
      </div>
    </section>
  );
}
