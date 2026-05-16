"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { 
  Search, 
  Filter, 
  ArrowRight, 
  PackageCheck, 
  SlidersHorizontal, 
  Sparkles, 
  X, 
  CheckCircle2, 
  ChevronRight,
  HelpCircle,
  Phone
} from "lucide-react";
import { PRODUCTS, CATEGORIES, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");

  // Extract all unique tags across products
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    PRODUCTS.forEach(p => p.tags.forEach(t => tagsSet.add(t)));
    return Array.from(tagsSet);
  }, []);

  // Filter and sort logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = searchQuery === "" || 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.hindiName && p.hindiName.includes(searchQuery)) ||
        p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
      const matchesTag = selectedTag === "all" || p.tags.includes(selectedTag);

      return matchesSearch && matchesCat && matchesTag;
    }).sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "category") return a.category.localeCompare(b.category);
      if (sortBy === "featured") return (b.featured === true ? 1 : 0) - (a.featured === true ? 1 : 0);
      return 0;
    });
  }, [searchQuery, selectedCategory, selectedTag, sortBy]);

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= PRODUCTS HERO BANNER ================= */}
      <section className="relative w-full h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <Image 
          src="/images/products_banner.png" 
          alt="Master Inventory Warehouse"
          fill
          priority
          className="object-cover object-center opacity-75 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-3 pt-32 pb-16">
          <span className="text-xs font-bold text-white uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            Master B2B Inventory Feed
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Full Product Ecosystem
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium">
            Search, filter, and inspect our complete catalogue of 120+ premium imported SKUs. Review packaging dimensions and direct wholesale distribution specs.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 w-full flex flex-col gap-12">
        {/* Dynamic Multi-Criteria Search & Filter Console */}
        <div className="flex flex-col gap-6 bg-white p-6 sm:p-8 rounded-3xl border border-border shadow-md -mt-20 relative z-20">
          <div className="flex items-center justify-between border-b border-border pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary shadow-sm">
                <SlidersHorizontal className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-foreground text-lg tracking-tight">Catalogue Filtering Console</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1.5 rounded-full border border-primary/20 shadow-sm">
                {filteredProducts.length} Matching SKUs
              </span>
              {(searchQuery || selectedCategory !== "all" || selectedTag !== "all") && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedTag("all");
                  }}
                  className="p-1.5 rounded-lg bg-background border border-border text-muted-foreground hover:text-foreground hover:bg-white transition-all shadow-sm"
                  title="Clear filters"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 flex items-center gap-3 px-4 py-3 bg-background rounded-xl border border-border focus-within:border-primary transition-colors shadow-sm">
              <Search className="w-5 h-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search by SKU name, Hindi title, tags, or description..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-transparent text-xs text-foreground outline-none w-full"
              />
            </div>

            {/* Category Select */}
            <div className="md:col-span-3 flex flex-col gap-1">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-3 bg-background rounded-xl border border-border text-xs font-bold text-foreground outline-none focus:border-primary transition-colors shadow-sm"
              >
                <option value="all">All Segments (5 Lines)</option>
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            {/* Tag Select */}
            <div className="md:col-span-2 flex flex-col gap-1">
              <select
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="px-4 py-3 bg-background rounded-xl border border-border text-xs font-bold text-foreground outline-none focus:border-primary transition-colors shadow-sm"
              >
                <option value="all">All Specification Tags</option>
                {allTags.map(tag => (
                  <option key={tag} value={tag}>{tag}</option>
                ))}
              </select>
            </div>

            {/* Sort Select */}
            <div className="md:col-span-2 flex flex-col gap-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-3 bg-background rounded-xl border border-border text-xs font-bold text-foreground outline-none focus:border-primary transition-colors shadow-sm"
              >
                <option value="name">Sort: Alphabetical</option>
                <option value="featured">Sort: Featured First</option>
                <option value="category">Sort: By Segment</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          {filteredProducts.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-24"
            >
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="group relative flex flex-col bg-white rounded-3xl border border-border hover:border-primary/50 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden justify-between"
                >
                  {/* Link wrapper covering the entire card */}
                  <Link href={`/products/${product.id}`} className="absolute inset-0 z-20" />

                  {/* Product Image Edge-to-Edge */}
                  <div className="w-full h-64 bg-muted/20 relative overflow-hidden border-b border-border/50">
                    <Image 
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                    {/* Top Right Badge: Pack Size */}
                    <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-border text-xs font-extrabold text-primary shadow-md z-10 flex items-center gap-1.5">
                      <PackageCheck className="w-4 h-4 text-[#7ebd0b]" />
                      <span>{product.packSize}</span>
                    </div>

                    {/* Bottom Right Badge: Hindi Name */}
                    {product.hindiName && (
                      <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-md z-10">
                        {product.hindiName}
                      </div>
                    )}
                  </div>

                  {/* Product Info & CTA */}
                  <div className="p-8 flex flex-col gap-4 flex-grow justify-between bg-gradient-to-b from-white via-white to-muted/10">
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        {product.tags.slice(0, 2).map(tag => (
                          <span key={tag} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors tracking-tight">
                          {product.name}
                        </h3>
                        <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-sm shrink-0">
                          <ArrowRight className="w-5 h-5" />
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {product.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors">
                      <span className="flex items-center gap-1.5">
                        <Sparkles className="w-4 h-4 text-[#7ebd0b]" />
                        <span>View Specifications</span>
                      </span>
                      <span className="flex items-center gap-1 font-extrabold text-primary">
                        <span>Inspect</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            /* Empty State Console */
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="premium-card p-16 rounded-3xl flex flex-col items-center justify-center text-center gap-6 max-w-2xl mx-auto my-12"
            >
              <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-sm">
                <HelpCircle className="w-10 h-10 animate-pulse" />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-bold text-foreground tracking-tight">No Matching SKUs Found</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  We couldn't find any products matching your specific search criteria. Please try resetting your active filters or explore our B2B wholesale inquiry channels.
                </p>
              </div>
              <div className="flex items-center gap-4 pt-4">
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedTag("all");
                  }}
                  className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-xs shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all"
                >
                  Reset Filtering Console
                </button>
                <Link
                  href="/contact"
                  className="px-6 py-3 rounded-xl bg-background border border-border text-foreground font-bold text-xs hover:bg-white transition-all shadow-sm flex items-center gap-2"
                >
                  <Phone className="w-4 h-4 text-secondary" />
                  <span>Contact Procurement</span>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
