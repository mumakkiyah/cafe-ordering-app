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

  const getCount = (cat: string) => {
    if (cat === "All") return menu.length;
    return menu.filter((item) => item.category === cat).length;
  };

  return (
    <div className="pb-12 bg-[#faf8f5]">
      {/* Sticky Category Bar */}
      <nav
        aria-label="Menu categories"
        className="sticky top-0 z-10 w-full border-b border-stone-200/80 bg-[#faf8f5]/95 py-3.5 backdrop-blur"
      >
        <div className="mx-auto flex max-w-5xl gap-2 overflow-x-auto px-4">
          {["All", ...categories].map((category) => {
            const isActive = activeCategory === category;
            const count = getCount(category);
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`shrink-0 flex items-center gap-1.5 rounded-full px-4 py-1.5 text-sm font-medium transition shadow-sm ${
                  isActive
                    ? "bg-[#9c6f43] text-white hover:bg-[#855e39]"
                    : "border border-stone-200 bg-white text-stone-700 hover:border-stone-300 hover:bg-stone-50"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-stone-100 text-stone-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Menu Lists */}
      <div className="mx-auto mt-6 max-w-5xl space-y-10 px-4">
        {visibleCategories.map((category) => {
          const items = menu.filter((item) => item.category === category);
          return (
            <section key={category}>
              <div className="mb-4 flex items-baseline justify-between">
                <h2 className="font-heading text-lg font-bold text-stone-900 sm:text-xl">
                  {category}
                </h2>
                <span className="text-xs text-stone-500 font-medium">
                  {items.length} {items.length === 1 ? "item" : "items"}
                </span>
              </div>
              
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((item) => (
                  <ItemCard key={item.name} item={item} onSelect={onSelect} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}