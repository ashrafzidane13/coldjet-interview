interface SpecRowProps {
  label: string;
  value: string;
}

export function SpecRow({ label, value }: SpecRowProps) {
  return (
    <tr className="group border-t border-gray-200 odd:bg-white even:bg-gray-50/50 transition-all duration-300 hover:bg-blue-50/50 hover:shadow-sm">
      <th className="w-1/2 px-4 py-3 font-medium text-gray-700 transition-colors duration-300 group-hover:text-blue-700">
        {label}
      </th>
      <td className="w-1/2 px-4 py-3 text-gray-600 transition-colors duration-300 group-hover:text-gray-900">
        {value}
      </td>
    </tr>
  );
}
