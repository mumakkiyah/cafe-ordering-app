"use client";

import { useState } from "react";
import type { MenuItem } from "@/types";
import ItemCard from "@/components/ItemCard";

export default function MenuGrid({
  menu,
  onSelect,
}: {
  menu: MenuItem[];
  onSelect: (item: MenuItem) => void;
}) {
  const categories = Array.from(new Set(menu.map((item) => item.category)));
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const visibleCategories =
    activeCategory === "All" ? categories : categories.filter((c) => c === activeCategory);

  return (
    <div className="pb-10">
      <nav
        aria-label="Menu categories"
        className="sticky top-0 z-10 w-full border-b border-stone-200/80 bg-stone-50/95 backdrop-blur"
      >
        <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4 py-3">
          {["All", ...categories].map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-medium transition ${
                  isActive
                    ? "bg-[#9c6f43] text-white"
                    : "border border-stone-300 bg-white text-stone-700 hover:border-stone-400"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </nav>

      <div className="mx-auto mt-6 max-w-5xl space-y-8 px-4">
        {visibleCategories.map((category) => (
          <section key={category}>
            <h2 className="font-heading mb-3 text-lg font-bold text-stone-900 sm:text-xl">
              {category}
            </h2>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4">
              {menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <ItemCard key={item.name} item={item} onSelect={onSelect} />
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );