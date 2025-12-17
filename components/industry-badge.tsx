interface IndustryBadgeProps {
  industry: string;
}

export function IndustryBadge({ industry }: IndustryBadgeProps) {
  return (
    <span className="inline-block rounded-full border border-gray-300 bg-white px-3 py-1 transition-all duration-300 hover:border-blue-400 hover:bg-blue-50 hover:scale-105 hover:shadow-sm">
      {industry}
    </span>
  );
}
