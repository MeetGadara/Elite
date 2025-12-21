import { useState, useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ChevronDown, X } from "lucide-react";

const filters = [
  {
    id: "category",
    label: "Category",
    options: ["New Arrivals", "Tops", "Bottoms", "Outerwear", "Footwear", "Accessories"]
  },
  {
    id: "size",
    label: "Size",
    options: ["XS", "S", "M", "L", "XL", "XXL"]
  },
  {
    id: "color",
    label: "Color",
    options: ["Red", "Black", "White", "Neutral", "Gold"]
  },
  {
    id: "price",
    label: "Price Range",
    options: ["$0-$250", "$250-$500", "$500-$1000", "$1000+"]
  }
];

export default function FilterBar({ onFilterChange }: { onFilterChange?: (filters: any) => void }) {
  const [activeFilters, setActiveFilters] = useState<Record<string, string[]>>({});
  const [expandedFilter, setExpandedFilter] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement>(null);

  const toggleFilter = (filterId: string, option: string) => {
    const newFilters = { ...activeFilters };
    if (!newFilters[filterId]) {
      newFilters[filterId] = [];
    }

    const index = newFilters[filterId].indexOf(option);
    if (index > -1) {
      newFilters[filterId].splice(index, 1);
    } else {
      newFilters[filterId].push(option);
    }

    setActiveFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const clearAllFilters = () => {
    setActiveFilters({});
    onFilterChange?.({});
  };

  const hasActiveFilters = Object.values(activeFilters).some(arr => arr.length > 0);

  return (
    <div ref={barRef} className="sticky top-[80px] z-40 bg-white border-b border-neutral-200">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex flex-col gap-6">
          {/* Filter Toggle Row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                Filters
              </span>
              {hasActiveFilters && (
                <button
                  onClick={clearAllFilters}
                  className="text-xs text-primary hover:opacity-70 transition-opacity uppercase tracking-widest font-medium flex items-center gap-1"
                >
                  <X className="w-3 h-3" />
                  Clear All
                </button>
              )}
            </div>
            <div className="text-xs text-muted-foreground uppercase tracking-widest">
              Showing results
            </div>
          </div>

          {/* Filter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {filters.map((filter) => (
              <div key={filter.id} className="border border-neutral-200">
                <button
                  onClick={() => setExpandedFilter(expandedFilter === filter.id ? null : filter.id)}
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-neutral-50 transition-colors text-left"
                >
                  <span className="text-sm font-medium uppercase tracking-wider">{filter.label}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ${
                      expandedFilter === filter.id ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {/* Expanded Options */}
                {expandedFilter === filter.id && (
                  <div className="border-t border-neutral-200 py-2">
                    {filter.options.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 px-4 py-2 cursor-pointer hover:bg-neutral-50 transition-colors"
                      >
                        <input
                          type="checkbox"
                          checked={activeFilters[filter.id]?.includes(option) || false}
                          onChange={() => toggleFilter(filter.id, option)}
                          className="w-4 h-4 accent-primary cursor-pointer"
                        />
                        <span className="text-sm text-foreground">{option}</span>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}