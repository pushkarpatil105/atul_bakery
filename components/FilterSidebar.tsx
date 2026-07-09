"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SlidersHorizontal, X, ChevronDown } from "lucide-react";
import { siteConfig } from "@/site.config";

export interface FilterState {
  categories: string[];
  weights: string[];
  flavours: string[];
  dietary: string[];
  priceRange: [number, number];
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (filters: FilterState) => void;
  maxPrice: number;
}

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="border-b border-primary/8 pb-5 mb-5 last:border-b-0 last:pb-0 last:mb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-left mb-3 cursor-pointer"
      >
        <h4 className="font-heading text-base font-bold text-primary">
          {title}
        </h4>
        <ChevronDown
          size={18}
          className={`text-primary-light transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Checkbox({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="flex items-center gap-3 py-1.5 cursor-pointer group">
      <div
        className={`w-[18px] h-[18px] rounded-md border-2 flex items-center justify-center transition-all duration-200 ${
          checked
            ? "bg-accent border-accent"
            : "border-primary/20 group-hover:border-accent/50"
        }`}
      >
        {checked && (
          <motion.svg
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-3 h-3 text-white"
            viewBox="0 0 12 12"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M2 6l3 3 5-5" />
          </motion.svg>
        )}
      </div>
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <span className="text-sm font-body text-primary-light group-hover:text-primary transition-colors">
        {label}
      </span>
    </label>
  );
}

export function FilterSidebar({
  filters,
  onChange,
  maxPrice,
}: FilterSidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleArrayFilter = (
    key: keyof Pick<FilterState, "categories" | "weights" | "flavours" | "dietary">,
    value: string
  ) => {
    const current = filters[key];
    const next = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value];
    onChange({ ...filters, [key]: next });
  };

  const clearAll = () => {
    onChange({
      categories: [],
      weights: [],
      flavours: [],
      dietary: [],
      priceRange: [0, maxPrice],
    });
  };

  const activeCount =
    filters.categories.length +
    filters.weights.length +
    filters.flavours.length +
    filters.dietary.length +
    (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0);

  const filterContent = (
    <>
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-heading text-xl font-bold text-primary">Filters</h3>
        {activeCount > 0 && (
          <button
            onClick={clearAll}
            className="text-xs font-medium text-secondary hover:text-secondary-hover transition-colors font-body cursor-pointer"
          >
            Clear All ({activeCount})
          </button>
        )}
      </div>

      <FilterSection title="Category">
        <div className="space-y-0.5">
          {siteConfig.categories.map((cat) => (
            <Checkbox
              key={cat}
              label={cat}
              checked={filters.categories.includes(cat)}
              onChange={() => toggleArrayFilter("categories", cat)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Weight">
        <div className="space-y-0.5">
          {siteConfig.weights.map((w) => (
            <Checkbox
              key={w}
              label={w}
              checked={filters.weights.includes(w)}
              onChange={() => toggleArrayFilter("weights", w)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Flavour">
        <div className="space-y-0.5">
          {siteConfig.flavours.map((f) => (
            <Checkbox
              key={f}
              label={f}
              checked={filters.flavours.includes(f)}
              onChange={() => toggleArrayFilter("flavours", f)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Dietary">
        <div className="space-y-0.5">
          {siteConfig.dietaryOptions.map((d) => (
            <Checkbox
              key={d}
              label={d}
              checked={filters.dietary.includes(d)}
              onChange={() => toggleArrayFilter("dietary", d)}
            />
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="px-1">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-body text-primary-light">
              ₹{filters.priceRange[0]}
            </span>
            <span className="text-sm font-body text-primary-light">
              ₹{filters.priceRange[1].toLocaleString("en-IN")}
            </span>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-primary-light/60 font-body">Min</label>
              <input
                type="range"
                min={0}
                max={maxPrice}
                step={100}
                value={filters.priceRange[0]}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    priceRange: [Number(e.target.value), filters.priceRange[1]],
                  })
                }
                className="w-full accent-accent h-1.5 cursor-pointer"
              />
            </div>
            <div>
              <label className="text-xs text-primary-light/60 font-body">Max</label>
              <input
                type="range"
                min={0}
                max={maxPrice}
                step={100}
                value={filters.priceRange[1]}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    priceRange: [filters.priceRange[0], Number(e.target.value)],
                  })
                }
                className="w-full accent-accent h-1.5 cursor-pointer"
              />
            </div>
          </div>
        </div>
      </FilterSection>
    </>
  );

  return (
    <>
      {/* Mobile Filter Toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden btn btn-outline mb-4 gap-2 cursor-pointer"
        id="mobile-filter-toggle"
      >
        <SlidersHorizontal size={18} />
        Filters
        {activeCount > 0 && (
          <span className="badge badge-accent text-[10px] ml-1">
            {activeCount}
          </span>
        )}
      </button>

      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[280px] flex-shrink-0">
        <div className="sticky top-[88px] bg-white rounded-2xl p-6 shadow-sm">
          {filterContent}
        </div>
      </aside>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-[320px] max-w-[85vw] bg-background z-[60] overflow-y-auto p-6 lg:hidden"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-cream-dark transition-colors cursor-pointer"
                aria-label="Close filters"
              >
                <X size={20} className="text-primary" />
              </button>
              {filterContent}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
