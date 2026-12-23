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
  const isHot = item.hotPrice != null;
  const isCold = item.coldPrice != null;
  const tempLabel =
    isHot && isCold ? "Hot · Cold" : isHot ? "Hot only" : isCold ? "Cold only" : null;

  return (
    <button
      type="button"
      disabled={item.soldOut}
      onClick={() => onSelect(item)}
      className="group flex h-full w-full flex-col items-start gap-2 rounded-xl border border-stone-200/90 bg-white p-2.5 text-left transition hover:border-[#9c6f43]/40 hover:shadow-sm disabled:opacity-50 sm:flex-row sm:items-center sm:gap-3 sm:p-3"
    >
      <ItemImage
        src={`/menu/${item.imageFilename}`}
        alt={item.name}
        className="aspect-square w-full shrink-0 rounded-lg object-cover transition group-hover:scale-[1.02] sm:h-16 sm:w-16"
      />
      <div className="min-w-0 w-full flex-1">
        <div className="flex items-start justify-between gap-1.5">
          <span className="truncate text-sm font-semibold leading-snug text-stone-900 transition group-hover:text-[#855e39] sm:text-base">
            {item.name}
          </span>
          {item.soldOut && (
            <span className="shrink-0 rounded bg-stone-200 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
              Sold Out
            </span>
          )}
        </div>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
          <span className="text-xs font-medium tabular-nums text-stone-600 sm:text-sm">
            {priceRangeLabel(item)}
          </span>
          {tempLabel && (
            <span className="rounded bg-stone-100/90 px-1.5 py-0.5 text-[9px] font-medium uppercase tracking-wider text-stone-500">
              {tempLabel}
            </span>
          )}
        </div>
      </div>
    </button>
  );
}