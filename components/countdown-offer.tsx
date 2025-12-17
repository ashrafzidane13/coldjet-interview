"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { formatTimeValue, formatPrice } from "../lib/utils";

interface TimeLeft {
  hours: number;
  minutes: number;
  seconds: number;
}

export function CountdownOffer() {
  // Set countdown to 48 hours from now
  const [targetTime] = useState(() => {
    const now = new Date().getTime();
    const hours48 = 48 * 60 * 60 * 1000; // 48 hours in milliseconds
    return now + hours48;
  });

  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    hours: 48,
    minutes: 0,
    seconds: 0,
  });
  const [expired, setExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetTime - now;

      if (difference <= 0) {
        setExpired(true);
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        clearInterval(timer);
        return;
      }

      const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const originalPrice = 50000;
  const discountPrice = 42500;
  const savings = originalPrice - discountPrice;

  if (expired) {
    return (
      <section className="mt-16">
        <div className="rounded-2xl border border-gray-300 bg-gray-100 p-6 text-center">
          <p className="text-sm font-medium text-gray-600">
            This offer has expired. Please contact us for current pricing.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mt-16">
      <div className="rounded-2xl border-2 border-green-500 bg-linear-to-br from-green-50 to-blue-50 p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-red-500 px-2 py-1 text-xs font-bold text-white">
                LIMITED TIME
              </span>
              <span className="text-xs font-semibold text-green-700">
                Special Offer
              </span>
            </div>
            <h3 className="text-lg font-bold text-gray-900">
              Save ${formatPrice(savings)} Today!
            </h3>
          </div>
          <div className="hidden sm:block">
            <img
              src="/clock.svg"
              alt=""
              className="h-12 w-12"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="mb-4 grid grid-cols-3 gap-2 sm:gap-4">
          <div className="rounded-lg border-2 border-green-500 bg-white p-3 text-center">
            <div className="text-2xl font-bold text-green-700">
              {formatTimeValue(timeLeft.hours)}
            </div>
            <div className="text-xs font-medium text-gray-600">Hours</div>
          </div>
          <div className="rounded-lg border-2 border-green-500 bg-white p-3 text-center">
            <div className="text-2xl font-bold text-green-700">
              {formatTimeValue(timeLeft.minutes)}
            </div>
            <div className="text-xs font-medium text-gray-600">Minutes</div>
          </div>
          <div className="rounded-lg border-2 border-green-500 bg-white p-3 text-center">
            <div className="text-2xl font-bold text-green-700">
              {formatTimeValue(timeLeft.seconds)}
            </div>
            <div className="text-xs font-medium text-gray-600">Seconds</div>
          </div>
        </div>

        <div className="mb-4 rounded-lg border border-green-200 bg-white p-4">
          <div className="mb-2 flex items-baseline gap-2">
            <span className="text-sm text-gray-500 line-through">
              ${formatPrice(originalPrice)}
            </span>
            <span className="text-xs text-gray-500">Regular Price</span>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-green-700">
              ${formatPrice(discountPrice)}
            </span>
            <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-800">
              15% OFF
            </span>
          </div>
          <div className="mt-2 text-xs text-gray-600">
            Per unit • Includes installation &amp; training
          </div>
        </div>

        <div className="space-y-2">
          <Link
            href="#contact"
            className="block w-full rounded-lg bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-green-700"
          >
            Claim This Offer Now
          </Link>
          <p className="text-center text-xs text-gray-600">
            Offer expires in{" "}
            <span className="font-semibold text-green-700">
              {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
