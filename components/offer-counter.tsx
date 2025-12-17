"use client";

import { useState } from "react";

interface OfferData {
  name: string;
  email: string;
  company: string;
  quantity: number;
  budget: string;
  message: string;
}

export function OfferCounter() {
  const [step, setStep] = useState<"form" | "offer" | "counter">("form");
  const [offerData, setOfferData] = useState<OfferData>({
    name: "",
    email: "",
    company: "",
    quantity: 1,
    budget: "",
    message: "",
  });
  const [userOffer, setUserOffer] = useState<string>("");
  const [counterOffer, setCounterOffer] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate processing
    setTimeout(() => {
      setStep("offer");
    }, 500);
  };

  const handleOfferSubmit = () => {
    // Simulate counter-offer calculation
    const basePrice = 45000;
    const quantity = offerData.quantity;
    const discount = quantity >= 3 ? 0.15 : quantity >= 2 ? 0.1 : 0.05;
    const calculatedPrice = basePrice * quantity * (1 - discount);
    const counterPrice = calculatedPrice * 0.95; // 5% better than calculated

    setCounterOffer(
      `$${counterPrice.toLocaleString("en-US", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      })}`
    );
    setStep("counter");
  };

  const resetFlow = () => {
    setStep("form");
    setUserOffer("");
    setCounterOffer("");
  };

  return (
    <div className="space-y-6">
      {step === "form" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="offer-name"
                className="text-xs font-medium text-gray-700"
              >
                Name *
              </label>
              <input
                id="offer-name"
                type="text"
                required
                value={offerData.name}
                onChange={(e) =>
                  setOfferData({ ...offerData, name: e.target.value })
                }
                placeholder="John Doe"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="offer-email"
                className="text-xs font-medium text-gray-700"
              >
                Work email *
              </label>
              <input
                id="offer-email"
                type="email"
                required
                value={offerData.email}
                onChange={(e) =>
                  setOfferData({ ...offerData, email: e.target.value })
                }
                placeholder="john@company.com"
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500"
              />
            </div>
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="offer-company"
              className="text-xs font-medium text-gray-700"
            >
              Company *
            </label>
            <input
              id="offer-company"
              type="text"
              required
              value={offerData.company}
              onChange={(e) =>
                setOfferData({ ...offerData, company: e.target.value })
              }
              placeholder="Your Company Inc."
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="offer-quantity"
                className="text-xs font-medium text-gray-700"
              >
                Quantity *
              </label>
              <input
                id="offer-quantity"
                type="number"
                required
                min="1"
                value={offerData.quantity}
                onChange={(e) =>
                  setOfferData({
                    ...offerData,
                    quantity: parseInt(e.target.value) || 1,
                  })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 focus:border-blue-500"
              />
            </div>
            <div className="space-y-1.5">
              <label
                htmlFor="offer-budget"
                className="text-xs font-medium text-gray-700"
              >
                Budget range
              </label>
              <select
                id="offer-budget"
                value={offerData.budget}
                onChange={(e) =>
                  setOfferData({ ...offerData, budget: e.target.value })
                }
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 focus:border-blue-500"
              >
                <option value="">Select range</option>
                <option value="under-50k">Under $50,000</option>
                <option value="50k-100k">$50,000 - $100,000</option>
                <option value="100k-250k">$100,000 - $250,000</option>
                <option value="250k-plus">$250,000+</option>
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="offer-message"
              className="text-xs font-medium text-gray-700"
            >
              Additional requirements
            </label>
            <textarea
              id="offer-message"
              rows={3}
              value={offerData.message}
              onChange={(e) =>
                setOfferData({ ...offerData, message: e.target.value })
              }
              placeholder="Tell us about your application, timeline, or special requirements..."
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-xs text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500"
            />
          </div>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center rounded-full bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white shadow-sm shadow-blue-500/40 transition hover:bg-blue-700"
          >
            Request Quote
          </button>
        </form>
      )}

      {step === "offer" && (
        <div className="space-y-4">
          <div className="rounded-2xl border border-green-500/40 bg-green-50 p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <img
                  src="/check-circle.svg"
                  alt=""
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-sm font-semibold text-green-900">
                Quote Request Received
              </h3>
            </div>
            <p className="mb-4 text-xs text-green-800">
              Thank you, {offerData.name}! We&apos;ve received your request for{" "}
              {offerData.quantity} {offerData.quantity === 1 ? "unit" : "units"}
              . Based on your requirements, here&apos;s our initial pricing:
            </p>
            <div className="rounded-lg border border-green-200 bg-white p-4">
              <div className="mb-2 text-xs text-gray-600">
                Base Price (per unit)
              </div>
              <div className="text-2xl font-bold text-gray-900">$45,000</div>
              <div className="mt-2 text-xs text-gray-600">
                Quantity: {offerData.quantity} × $45,000 = $
                {(45000 * offerData.quantity).toLocaleString()}
              </div>
              {offerData.quantity >= 2 && (
                <div className="mt-2 text-xs text-green-700">
                  Volume discount:{" "}
                  {offerData.quantity >= 3
                    ? "15%"
                    : offerData.quantity >= 2
                      ? "10%"
                      : "5%"}
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <label
              htmlFor="user-offer"
              className="text-xs font-medium text-gray-700"
            >
              Make your offer (optional)
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-gray-500">
                  $
                </span>
                <input
                  id="user-offer"
                  type="text"
                  value={userOffer}
                  onChange={(e) => {
                    const value = e.target.value.replace(/[^0-9]/g, "");
                    setUserOffer(value);
                  }}
                  placeholder="Enter your offer"
                  className="w-full rounded-lg border border-gray-300 bg-white pl-7 pr-3 py-2 text-xs text-gray-900 outline-none ring-0 placeholder:text-gray-400 focus:border-blue-500"
                />
              </div>
              <button
                type="button"
                onClick={handleOfferSubmit}
                className="inline-flex items-center justify-center rounded-lg border border-blue-500 bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
              >
                Submit Offer
              </button>
            </div>
            <p className="text-xs text-gray-500">
              Or{" "}
              <button
                type="button"
                onClick={() => setStep("counter")}
                className="text-blue-600 underline underline-offset-2 hover:text-blue-700"
              >
                accept our quote
              </button>
            </p>
          </div>
        </div>
      )}

      {step === "counter" && (
        <div className="space-y-4">
          {userOffer && (
            <div className="rounded-2xl border border-blue-500/40 bg-blue-50 p-4">
              <div className="mb-2 text-xs font-medium text-blue-900">
                Your Offer
              </div>
              <div className="text-xl font-bold text-blue-900">
                ${parseInt(userOffer).toLocaleString()}
              </div>
            </div>
          )}

          <div className="rounded-2xl border border-green-500/40 bg-green-50 p-6">
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white">
                <img
                  src="/check-circle.svg"
                  alt=""
                  className="h-5 w-5"
                  aria-hidden="true"
                />
              </div>
              <h3 className="text-sm font-semibold text-green-900">
                Counter-Offer
              </h3>
            </div>
            <p className="mb-4 text-xs text-green-800">
              We appreciate your interest! After reviewing your offer and
              requirements, we&apos;re pleased to present our best
              counter-offer:
            </p>
            <div className="rounded-lg border border-green-200 bg-white p-6">
              <div className="mb-2 text-xs text-gray-600">Our Best Price</div>
              <div className="mb-4 text-3xl font-bold text-green-700">
                {counterOffer}
              </div>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex justify-between">
                  <span>Includes:</span>
                </div>
                <ul className="ml-4 list-disc space-y-1">
                  <li>Full AeroPro X7 system</li>
                  <li>Installation &amp; training</li>
                  <li>1-year warranty</li>
                  <li>Technical support</li>
                </ul>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={resetFlow}
                className="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-2 text-xs font-medium text-gray-700 transition hover:bg-gray-50"
              >
                Start Over
              </button>
              <button
                type="button"
                className="flex-1 rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-green-700"
              >
                Accept Offer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
