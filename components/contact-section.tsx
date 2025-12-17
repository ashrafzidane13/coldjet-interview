import Link from "next/link";
import { COLD_JET_BASE_URL } from "../lib/aeropro";
import { OfferCounter } from "./offer-counter";

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mt-16 space-y-6 rounded-2xl border border-gray-200 bg-linear-to-r from-blue-50 via-white to-green-50 p-6 sm:p-8"
    >
      <div className="space-y-2">
        <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          Request Quote &amp; Make an Offer
        </h2>
        <p className="text-sm text-gray-700 sm:text-base">
          Get a personalized quote for the AeroPro X7. Submit your offer and
          receive our best counter-offer. This interactive demo showcases the
          quote negotiation process.
        </p>
      </div>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <OfferCounter />
      </div>

      <div className="rounded-lg border border-gray-200 bg-white/60 p-4 text-xs text-gray-600">
        <p>
          <strong>Note:</strong> This is a design demonstration. For real
          equipment quotes, please visit{" "}
          <Link
            href={COLD_JET_BASE_URL}
            target="_blank"
            rel="noreferrer"
            className="text-blue-600 underline underline-offset-2"
          >
            coldjet.com
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
