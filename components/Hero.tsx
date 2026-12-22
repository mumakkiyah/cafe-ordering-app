import type { Settings } from "@/types";
import { formatHours } from "@/lib/openStatus";

export default function Hero({ settings, isOpen }: { settings: Settings; isOpen: boolean }) {
  const daysShort = settings.openingDays.map((d) => d.slice(0, 3)).join("–");

  return (
    <header className="border-b border-stone-200/60 bg-stone-50/50 px-4 py-4 md:py-9">
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-12 md:items-center md:gap-8">
        {/* Left: Brand Details & Info */}
        <div className="flex flex-col items-start text-left md:col-span-7">
          <span className="hidden rounded-full bg-stone-200/60 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-stone-700 md:inline-flex md:items-center md:gap-1.5">
            ☕ Weekend Home Barista
          </span>

          {/* Mobile Banner: Compact, full-bleed antlers, zero extra chrome */}
          <div className="w-full overflow-hidden rounded-xl md:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero.png"
              alt={`${settings.cafeName} — Weekend Home Barista`}
              className="block h-auto w-full"
            />
          </div>

          <div className="mt-2.5 flex w-full items-baseline justify-between gap-2 md:mt-3">
            <h1 className="font-heading flex items-center gap-1.5 text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              {settings.cafeName}
              <span className="text-xl sm:text-3xl" aria-hidden>
                🫎
              </span>
            </h1>
            <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-stone-500 md:hidden">
              Weekend Barista
            </span>
          </div>

          <p className="mt-1 text-xs leading-snug text-stone-600 sm:text-base md:mt-2">
            {settings.description}
          </p>

          {/* Compact Location + Hours Row */}
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5 md:mt-4 md:gap-2.5">
            {settings.location && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-800 transition hover:border-stone-300 hover:bg-stone-50 md:px-3.5 md:py-1.5 md:text-xs"
              >
                <span className="text-[#9c6f43]" aria-hidden>
                  📍
                </span>
                <span className="underline decoration-stone-300 underline-offset-2">
                  {settings.location}
                </span>
              </a>
            )}

            {isOpen ? (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-800 md:px-3.5 md:py-1.5 md:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" />
                Open · {formatHours(settings)}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-amber-200 bg-amber-50/90 px-2.5 py-1 text-[11px] font-medium text-amber-900 md:px-3.5 md:py-1.5 md:text-xs">
                <span aria-hidden>🕒</span>
                <span className="md:hidden">
                  Closed · {daysShort}, {formatHours(settings)}
                </span>
                <span className="hidden md:inline">
                  Closed · Orders open {settings.openingDays.join(" & ")}, {formatHours(settings)}
                </span>
              </span>
            )}
          </div>

          {/* Single-line Utility Strip */}
          {(settings.paymentNote || settings.instagramHandle || settings.googleReviewLink) && (
            <div className="mt-2.5 flex w-full flex-wrap items-center gap-x-3 gap-y-1 border-t border-stone-200/60 pt-2 text-[11px] text-stone-500 md:mt-4 md:gap-x-4 md:pt-3 md:text-xs">
              {settings.paymentNote && (
                <span className="font-medium text-stone-600">{settings.paymentNote}</span>
              )}
              {settings.instagramHandle && (
                <a
                  href={`https://instagram.com/${settings.instagramHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-stone-500 transition hover:text-[#9c6f43]"
                >
                  @{settings.instagramHandle}
                </a>
              )}
              {settings.googleReviewLink && (
                <a
                  href={settings.googleReviewLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-stone-500 transition hover:text-[#9c6f43]"
                >
                  Google review
                </a>
              )}
            </div>
          )}
        </div>

        {/* Right: Split Brand Media Collage (Desktop) */}
        <div className="hidden md:col-span-5 md:block">
          <div className="grid grid-cols-12 gap-3 overflow-hidden rounded-2xl border border-stone-200/40 bg-stone-100 p-2 shadow-sm">
            <div className="col-span-5 h-44 overflow-hidden rounded-xl bg-[#7a5634]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero.png"
                alt={settings.cafeName}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="col-span-7 h-44 overflow-hidden rounded-xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/hero-coffee.jpg"
                alt="Fresh latte art in a blue ceramic cup"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}