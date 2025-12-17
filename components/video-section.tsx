export function VideoSection() {
  return (
    <section className="mt-16">
      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900 sm:text-2xl">
          See Dry Ice Blasting in Action
        </h2>
        <p className="text-sm text-gray-600 sm:text-base">
          Watch how Cold Jet&apos;s dry ice blasting technology delivers
          superior cleaning results.
        </p>
        <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
          <iframe
            src="https://www.youtube.com/embed/Sh5BUSgEA0E?controls=0&modestbranding=1&rel=0&showinfo=0&playsinline=1"
            title="Dry Ice Blasting Video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </div>
    </section>
  );
}
