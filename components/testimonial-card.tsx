import Image from "next/image";

interface TestimonialCardProps {
  quote: string;
  author: string;
  role: string;
  company: string;
  note?: string;
}

export function TestimonialCard({
  quote,
  author,
  role,
  company,
  note,
}: TestimonialCardProps) {
  return (
    <div className="group rounded-2xl border border-gray-200 bg-gray-50 p-6 transition-all duration-300 hover:border-green-300 hover:shadow-lg hover:shadow-green-500/10 sm:p-8">
      <div className="mb-4 flex items-start gap-3">
        <div className="shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          <Image
            src="/quote.svg"
            alt="Quote icon"
            width={24}
            height={24}
            className="h-6 w-6 transition-colors duration-300 group-hover:opacity-80"
            unoptimized
          />
        </div>
        <p className="text-sm leading-relaxed text-gray-800 transition-colors duration-300 group-hover:text-gray-900 sm:text-base">
          {quote}
        </p>
      </div>
      <p className="text-xs font-medium text-gray-600 transition-colors duration-300 group-hover:text-gray-700">
        {author}, {role} · {company}{" "}
        {note && <span className="text-gray-500">({note})</span>}
      </p>
    </div>
  );
}
