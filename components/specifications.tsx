import { AEROPRO_SPECS } from "../lib/aeropro";
import { SpecRow } from "./spec-row";

export function Specifications() {
  return (
    <section id="specifications" className="mt-16 space-y-6">
      <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
            Technical specifications
          </h2>
          <p className="max-w-xl text-sm text-gray-600 sm:text-base">
            Representative technical data for the conceptual AeroPro X7 system,
            inspired by modern dry ice blasting equipment in Cold Jet&apos;s
            portfolio.
          </p>
        </div>
        <p className="text-xs text-gray-500">
          Values shown are illustrative for portfolio storytelling.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-gray-50">
        <table className="w-full border-collapse text-left text-xs sm:text-sm">
          <tbody>
            {AEROPRO_SPECS.map((spec) => (
              <SpecRow key={spec.id} label={spec.label} value={spec.value} />
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
