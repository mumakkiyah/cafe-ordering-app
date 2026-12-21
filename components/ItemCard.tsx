import type { MenuItem } from "@/types";
import ItemImage from "@/components/ItemImage";
import { priceRangeLabel } from "@/lib/pricing";

export default function ItemCard({
  item,
  onSelect,
}: {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
}) {
  return (
    <button
      type="button"
      disabled={item.soldOut}
      onClick={() => onSelect(item)}
      className="flex h-full w-full flex-col rounded-xl border border-stone-200 bg-white p-3 text-left transition hover:border-stone-300 hover:bg-stone-50 disabled:opacity-50"
    >
      <div className="flex items-start gap-2.5">
        <ItemImage
          src={`/menu/${item.imageFilename}`}
          alt={item.name}
          className="h-14 w-14 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16"
        />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="truncate font-medium leading-tight text-stone-900">
              {item.name}
            </span>
            {item.soldOut && (
              <span className="rounded bg-stone-200 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
                Sold Out
              </span>
            )}
          </div>
          <div className="mt-0.5 text-sm font-medium text-stone-700">{priceRangeLabel(item)}</div>
        </div>
      </div>

      {item.description && (
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-stone-500">
          {item.description}
        </p>
      )}
    </button>
  );
}