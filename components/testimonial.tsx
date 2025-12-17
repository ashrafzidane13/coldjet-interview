import { AEROPRO_TESTIMONIALS } from "../lib/aeropro";
import { TestimonialCard } from "./testimonial-card";

export function Testimonial() {
  return (
    <section className="mt-16 space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-green-600">
          Customer insights
        </p>
        <h2 className="mt-2 text-xl font-semibold text-gray-900 sm:text-2xl">
          Trusted by industry leaders
        </h2>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {AEROPRO_TESTIMONIALS.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            quote={testimonial.quote}
            author={testimonial.author}
            role={testimonial.role}
            company={testimonial.company}
            note={testimonial.note}
          />
        ))}
      </div>
    </section>
  );
}
