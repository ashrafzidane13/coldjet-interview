interface FeatureCardProps {
  title: string;
  description: string;
  variant?: "green" | "blue";
}

export function FeatureCard({
  title,
  description,
  variant = "green",
}: FeatureCardProps) {
  const colorClasses =
    variant === "green"
      ? {
          border: "border-green-500/40",
          background: "bg-green-50",
          title: "text-green-900",
          description: "text-green-700/80",
        }
      : {
          border: "border-blue-500/40",
          background: "bg-blue-50",
          title: "text-blue-900",
          description: "text-blue-700/80",
        };

  return (
    <div
      className={`group rounded-xl border ${colorClasses.border} ${colorClasses.background} p-4 transition-all duration-300 hover:scale-105 hover:shadow-md`}
    >
      <h3
        className={`font-semibold ${colorClasses.title} transition-colors duration-300`}
      >
        {title}
      </h3>
      <p
        className={`mt-1 ${colorClasses.description} transition-colors duration-300`}
      >
        {description}
      </p>
    </div>
  );
}
