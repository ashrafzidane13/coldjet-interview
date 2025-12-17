import Image from "next/image";

interface ApplicationCardProps {
  title: string;
  description: string;
  features: readonly string[];
  imageSrc: string;
  imageAlt: string;
}

export function ApplicationCard({
  title,
  description,
  features,
  imageSrc,
  imageAlt,
}: ApplicationCardProps) {
  return (
    <article className="group space-y-3 overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 transition-all duration-300 hover:border-blue-300 hover:shadow-lg hover:shadow-blue-500/10">
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          unoptimized
        />
      </div>
      <div className="p-5 space-y-3">
        <h3 className="text-sm font-semibold text-gray-900 transition-colors duration-300 group-hover:text-blue-600 sm:text-base">
          {title}
        </h3>
        <p className="text-sm text-gray-600">{description}</p>
        <ul className="mt-3 space-y-1 text-xs text-gray-600">
          {features.map((feature, index) => (
            <li
              key={index}
              className=""
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              • {feature}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
