"use client";

import { useState, useMemo, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Search, LayoutGrid, List } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { FilterSidebar, type FilterState } from "@/components/FilterSidebar";

function CatalogContent() {
  const searchParams = useSearchParams();
  const categoryFromUrl = searchParams.get("category");

  const maxPrice = Math.max(...products.map((p) => p.price));

  const [filters, setFilters] = useState<FilterState>({
    categories: categoryFromUrl ? [categoryFromUrl] : [],
    weights: [],
    flavours: [],
    dietary: [],
    priceRange: [0, maxPrice],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<string>("featured");

  // Update category filter when URL changes
  useEffect(() => {
    if (categoryFromUrl) {
      setFilters((prev) => ({
        ...prev,
        categories: [categoryFromUrl],
      }));
    }
  }, [categoryFromUrl]);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.flavour.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    // Weight filter
    if (filters.weights.length > 0) {
      result = result.filter((p) => filters.weights.includes(p.weight));
    }

    // Flavour filter
    if (filters.flavours.length > 0) {
      result = result.filter((p) => filters.flavours.includes(p.flavour));
    }

    // Dietary filter
    if (filters.dietary.length > 0) {
      result = result.filter((p) =>
        filters.dietary.some((d) => p.dietary.includes(d))
      );
    }

    // Price range
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    // Sort
    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "name":
        result = [...result].sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "featured":
      default:
        result = [...result].sort(
          (a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0)
        );
        break;
    }

    return result;
  }, [filters, searchQuery, sortBy]);

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-accent blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-secondary blur-3xl" />
        </div>
        <div className="container-bakery relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-4xl sm:text-5xl font-bold text-white mb-3"
          >
            Our Collection 🍰
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 font-body text-lg"
          >
            Browse our complete range of freshly baked delights
          </motion.p>
        </div>
      </section>

      {/* Search + Sort Bar */}
      <div className="bg-white border-b border-primary/5 relative md:sticky md:top-[72px] z-30">
        <div className="container-bakery py-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-light/40"
            />
            <input
              type="text"
              placeholder="Search cakes, cookies, bread..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 rounded-full bg-background border border-primary/8 text-sm font-body text-primary placeholder:text-primary-light/40 focus:outline-none focus:border-accent/50 transition-colors"
              id="catalog-search"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2.5 rounded-full bg-background border border-primary/8 text-sm font-body text-primary focus:outline-none focus:border-accent/50 cursor-pointer"
              id="catalog-sort"
            >
              <option value="featured">Featured First</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="name">Name: A → Z</option>
            </select>

            {/* Results count */}
            <span className="text-sm text-primary-light/50 font-body hidden sm:inline whitespace-nowrap">
              {filteredProducts.length} items
            </span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container-bakery py-8">
        <div className="flex flex-col lg:flex-row items-start gap-8">
          {/* Filter Sidebar */}
          <FilterSidebar
            filters={filters}
            onChange={setFilters}
            maxPrice={maxPrice}
          />

          {/* Product Grid */}
          <div className="flex-1">
            {/* Mobile filter toggle is inside FilterSidebar */}

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <div className="text-6xl mb-4">🍰</div>
                <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                  No products found
                </h3>
                <p className="text-primary-light/60 font-body mb-6">
                  Try adjusting your filters or search query
                </p>
                <button
                  onClick={() => {
                    setFilters({
                      categories: [],
                      weights: [],
                      flavours: [],
                      dietary: [],
                      priceRange: [0, maxPrice],
                    });
                    setSearchQuery("");
                  }}
                  className="btn btn-primary cursor-pointer"
                >
                  Clear All Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CakesPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="text-4xl mb-4 animate-bounce">🍰</div>
            <p className="font-body text-primary-light">Loading deliciousness...</p>
          </div>
        </div>
      }
    >
      <CatalogContent />
    </Suspense>
  );
}
