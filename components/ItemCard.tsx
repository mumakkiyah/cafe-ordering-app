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
  const tempLabel = isHot && isCold ? "Hot · Cold" : isHot ? "Hot only" : isCold ? "Cold only" : null;

  return (
    <button
      type="button"
      disabled={item.soldOut}
      onClick={() => onSelect(item)}
      className="group flex h-full w-full flex-col justify-between rounded-xl border border-stone-200 bg-white p-3.5 text-left transition hover:border-[#9c6f43]/40 hover:shadow-sm disabled:opacity-50"
    >
      <div>
        <div className="flex items-start gap-3">
          <ItemImage
            src={`/menu/${item.imageFilename}`}
            alt={item.name}
            className="h-14 w-14 shrink-0 rounded-lg object-cover sm:h-16 sm:w-16 transition group-hover:scale-[1.02]"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-semibold text-stone-900 group-hover:text-[#855e39] transition leading-tight truncate">
                {item.name}
              </span>
              {item.soldOut && (
                <span className="rounded bg-stone-200 px-1.5 py-0.5 text-[10px] font-medium text-stone-600">
                  Sold Out
                </span>
              )}
            </div>
            <div className="mt-1 flex items-center gap-2">
              <span className="text-sm font-semibold text-stone-800">
                {priceRangeLabel(item)}
              </span>
              {tempLabel && (
                <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[9px] font-medium text-stone-500 uppercase tracking-wider">
                  {tempLabel}
                </span>
              )}
            </div>
          </div>
        </div>

        {item.description && (
          <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-stone-500">
            {item.description}
          </p>
        )}
      </div>
    </button>
  );
}