import type { Settings } from "@/types";
import { formatHours } from "@/lib/openStatus";

export default function Hero({ settings, isOpen }: { settings: Settings; isOpen: boolean }) {
  const validDays = settings.openingDays.filter((d) => d.trim().length > 0);
  const daysShort = validDays.map((d) => d.slice(0, 3)).join("–");
  const hoursText = formatHours(settings);
  const hasSchedule = validDays.length > 0 && Boolean(hoursText) && !hoursText.includes("undefined");

  return (
    <header className="border-b border-stone-200/60 bg-stone-50/50 px-4 py-4 md:py-9">
      <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-12 md:items-center md:gap-8">
        {/* Left: Brand Details & Info */}
        <div className="flex flex-col items-start text-left md:col-span-7">
          {/* Mobile Banner: Uncropped, full-bleed antlers */}
          <div className="w-full overflow-hidden rounded-xl md:hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/hero.png"
              alt={settings.cafeName}
              className="block h-auto w-full"
            />
          </div>

          {/* Heading + Floating Icon Pair (Mobile & Desktop) */}
          <div className="mt-2.5 flex w-full items-center justify-between gap-2 md:mt-0">
            <h1 className="font-heading text-2xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              {settings.cafeName}
            </h1>

            {(settings.instagramHandle || settings.googleReviewLink) && (
              <div className="flex shrink-0 items-center gap-2">
                {settings.instagramHandle && (
                  <a
                    href={`https://instagram.com/${settings.instagramHandle}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow @${settings.instagramHandle} on Instagram`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:bg-stone-50 md:h-10 md:w-10"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-[18px] md:w-[18px]" aria-hidden>
                      <defs>
                        <radialGradient id="ig-hero" cx="30%" cy="107%" r="150%">
                          <stop offset="0%" stopColor="#fdf497" />
                          <stop offset="5%" stopColor="#fdf497" />
                          <stop offset="45%" stopColor="#fd5949" />
                          <stop offset="60%" stopColor="#d6249f" />
                          <stop offset="90%" stopColor="#285AEB" />
                        </radialGradient>
                      </defs>
                      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#ig-hero)" />
                      <rect x="6.5" y="6.5" width="11" height="11" rx="3.5" fill="none" stroke="#fff" strokeWidth="1.4" />
                      <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.4" />
                      <circle cx="15.6" cy="8.4" r="0.9" fill="#fff" />
                    </svg>
                  </a>
                )}

                {settings.googleReviewLink && (
                  <a
                    href={settings.googleReviewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Leave a Google review"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white shadow-sm transition hover:border-stone-300 hover:bg-stone-50 md:h-10 md:w-10"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 md:h-[18px] md:w-[18px]" aria-hidden>
                      <path
                        fill="#4285F4"
                        d="M23.52 12.27c0-.85-.08-1.67-.22-2.45H12v4.64h6.47a5.53 5.53 0 0 1-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.82Z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.26v3.11A12 12 0 0 0 12 24Z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.27 14.28A7.2 7.2 0 0 1 4.89 12c0-.79.14-1.56.38-2.28V6.61H1.26A12 12 0 0 0 0 12c0 1.94.46 3.77 1.26 5.39l4.01-3.11Z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.76c1.77 0 3.35.61 4.6 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0 7.31 0 3.26 2.69 1.26 6.61l4.01 3.11C6.22 6.87 8.87 4.76 12 4.76Z"
                      />
                    </svg>
                  </a>
                )}
              </div>
            )}
          </div>

          <p className="mt-1 text-xs leading-snug text-stone-600 sm:text-base md:mt-2">
            {settings.description}
          </p>

          {/* Compact Location + Hours Row */}
          <div className="mt-2.5 flex min-h-[30px] flex-wrap items-center gap-1.5 md:mt-4 md:min-h-[34px] md:gap-2.5">
            {settings.location && (
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.location)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-1 rounded-full border border-stone-200 bg-white px-2.5 py-1 text-[11px] font-medium text-stone-800 transition hover:border-stone-300 hover:bg-stone-50 md:px-3.5 md:py-1.5 md:text-xs"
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
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-green-200 bg-green-50 px-2.5 py-1 text-[11px] font-medium text-green-800 md:px-3.5 md:py-1.5 md:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-green-600 animate-pulse" />
                Open{hasSchedule ? ` · ${hoursText}` : ""}
              </span>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border border-amber-200 bg-amber-50/90 px-2.5 py-1 text-[11px] font-medium text-amber-900 md:px-3.5 md:py-1.5 md:text-xs">
                <span aria-hidden>🕒</span>
                {hasSchedule ? (
                  <>
                    <span className="md:hidden">
                      Closed · {daysShort}, {hoursText}
                    </span>
                    <span className="hidden md:inline">
                      Closed · Open for orders on {validDays.join(" & ")}, {hoursText}
                    </span>
                  </>
                ) : (
                  <span>Closed · We will be back soon!</span>
                )}
              </span>
            )}
          </div>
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