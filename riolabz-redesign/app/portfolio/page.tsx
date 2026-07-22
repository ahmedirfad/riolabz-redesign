"use client";

import { useState } from "react";
import { portfolio } from "@/content/portfolio";

const categories = [
  "All",
  "Healthcare",
  "Automotive",
  "Finance",
  "Construction",
  "Manufacturing",
  "Business",
  "Ecommerce",
];

const ITEMS_PER_PAGE = 9;

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // Filter items based on selected category
  const filteredItems = selectedCategory === "All"
    ? portfolio
    : portfolio.filter((item) => item.category === selectedCategory);

  // Reset page when category changes
  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  // Calculate pagination variables
  const totalPages = Math.ceil(filteredItems.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedItems = filteredItems.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  return (
    <main className="mx-auto max-w-6xl px-6 py-20 md:px-8 font-sans">
      {/* Page Header */}
      <div className="mb-12 max-w-xl">
        <div className="animate-fade-in-up mb-3 text-xs font-mono text-indigo tracking-wider uppercase">PORTFOLIOS</div>
        <h1 className="animate-fade-in-up delay-75 mb-3.5 font-display text-4xl font-semibold tracking-tight text-ink">
          Systems we&apos;ve shipped.
        </h1>
        <p className="animate-fade-in-up delay-150 text-[15.5px] text-slate leading-relaxed">
          A selection of recent client portfolios across healthcare, finance, construction, ecommerce, and mobile.
        </p>
      </div>

      {/* Category Tabs Selection */}
      <div className="animate-fade-in-up delay-150 mb-10 flex flex-wrap items-center gap-2 border-b border-line pb-6 overflow-x-auto no-scrollbar scroll-smooth">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4.5 py-1.5 text-xs font-medium transition-all duration-300 cursor-pointer select-none border ${
                isActive
                  ? "bg-ink text-paper border-ink"
                  : "bg-paper text-slate border-line hover:border-slate hover:text-ink"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Grid of Portfolios */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-all duration-500 ease-out">
        {paginatedItems.length > 0 ? (
          paginatedItems.map((item, index) => (
            <div
              key={item.slug}
              className="group relative overflow-hidden rounded-xl border border-line bg-paper flex flex-col justify-between select-none cursor-pointer animate-fade-in-up"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              {/* Image Preview Container */}
              <div className="overflow-hidden relative h-48 border-b border-line bg-paper-2">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <div
                    className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(54,82,255,0.14), rgba(255,176,32,0.1)), repeating-linear-gradient(45deg, rgba(11,15,25,0.03) 0 2px, transparent 2px 14px)",
                    }}
                  />
                )}

                {/* Category Badge on Idle */}
                <div className="absolute top-4 left-4 z-10 lg:transition-opacity lg:duration-300 lg:group-hover:opacity-0">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper/90 backdrop-blur-xs px-2.5 py-0.5 font-mono text-[9px] font-semibold text-ink shadow-xs">
                    <span className="h-1.5 w-1.5 rounded-full bg-indigo" />
                    {item.category.toUpperCase()}
                  </span>
                </div>

                {/* Desktop hover dark overlay */}
                <div className="hidden lg:flex absolute inset-0 bg-ink/80 backdrop-blur-xs flex-col justify-end p-5 opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-350 ease-out z-20">
                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-indigo px-2.5 py-0.5 font-mono text-[9px] font-semibold text-paper shadow-sm mb-3">
                    {item.category.toUpperCase()}
                  </span>
                  <h3 className="text-[15.5px] font-semibold text-paper font-display tracking-tight leading-snug">
                    {item.name}
                  </h3>
                  <p className="text-[12px] text-slate-2 mt-1 leading-normal">
                    {item.type}
                  </p>
                </div>
              </div>

              {/* Mobile text block - visible ONLY on mobile/tablet screens */}
              <div className="p-4 bg-paper lg:hidden border-t border-line/30 flex-1 flex flex-col justify-center text-left">
                <h3 className="text-[14.5px] font-semibold text-ink leading-tight">
                  {item.name}
                </h3>
                <p className="text-[12px] text-slate mt-1.5 leading-normal">
                  {item.type}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-16 text-center text-slate">
            No portfolios found in this category.
          </div>
        )}
      </div>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-4 animate-fade-in-up">
          <button
            disabled={currentPage === 1}
            onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
            className="rounded-lg border border-line bg-paper px-4 py-2 text-xs font-semibold text-slate hover:text-ink disabled:opacity-40 disabled:hover:text-slate disabled:border-line cursor-pointer select-none transition-all duration-200"
          >
            Previous
          </button>
          <span className="text-xs font-mono text-slate">
            Page <span className="font-semibold text-ink">{currentPage}</span> of {totalPages}
          </span>
          <button
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
            className="rounded-lg border border-line bg-paper px-4 py-2 text-xs font-semibold text-slate hover:text-ink disabled:opacity-40 disabled:hover:text-slate disabled:border-line cursor-pointer select-none transition-all duration-200"
          >
            Next
          </button>
        </div>
      )}
    </main>
  );
}
