import type { Clinic } from "@/types";

type Group = Clinic["priceGroups"][number];

export default function PriceTable({ name: caption, items }: Group) {
  return (
    <table className="mt-8 w-full rounded-xl bg-background">
      <caption className="mb-2 text-left text-lg font-bold">{caption}</caption>
      <thead className="sr-only">
        <tr><th>Dịch vụ</th><th>Giá</th></tr>
      </thead>
      <tbody>
        {items.map(({ name, price, unit }) => (
          <tr key={name} className="border-b last:border-0">
            <th scope="row" className="px-4 py-3 text-left font-normal">{name}</th>
            <td className="px-4 py-3 text-right">
              <span className="font-bold whitespace-nowrap text-primary tabular-nums">{price}</span>
              {unit && <span className="block text-sm text-muted-foreground">mỗi {unit}</span>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
