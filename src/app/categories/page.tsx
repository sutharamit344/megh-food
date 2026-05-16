"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Sparkles, 
  ChevronRight, 
  ArrowRight, 
  Search, 
  Layers, 
  PackageCheck,
  CheckCircle2,
  Filter
} from "lucide-react";
import { CATEGORIES, PRODUCTS, type Category, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

export default function CategoriesPage() {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredCategories = CATEGORIES;

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= CATEGORIES HERO BANNER ================= */}
      <section className="relative w-full h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <Image 
          src="/images/hero_banner_main.png" 
          alt="Premium Flours & Pulses Assortment"
          fill
          priority
          className="object-cover object-center opacity-75 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-3 pt-32 pb-16">
          <span className="text-xs font-bold text-white uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            Premium Segment Taxonomy
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Product Segment Taxonomy
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium">
            Explore our premium imported product lines. Filter by segment to review targeted B2B SKU distributions and packaging specifications.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 w-full flex flex-col gap-16">
        {/* Dynamic Filtering Toolbar (Search Input Only) */}
        <div className="flex items-center gap-3 w-full max-w-xl mx-auto bg-white p-3.5 rounded-2xl border border-border shadow-md -mt-20 relative z-20 focus-within:border-primary transition-colors">
          <Search className="w-5 h-5 text-muted-foreground ml-2" />
          <input 
            type="text" 
            placeholder="Search segments or SKUs..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-transparent text-sm text-foreground outline-none w-full pr-2"
          />
        </div>

        {/* Category Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredCategories.map((cat) => {
            // Get products for this category matching search query
            const catProducts = PRODUCTS.filter(p => p.category === cat.id && (
              p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
              p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
            ));

            if (catProducts.length === 0 && searchQuery !== "") return null;

            return (
              <motion.div
                key={cat.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="group relative flex flex-col bg-white rounded-3xl border border-border hover:border-primary/50 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden"
              >
                {/* Link wrapper covering the entire card */}
                <Link href={`/products?category=${cat.id}`} className="absolute inset-0 z-20" />

                {/* Master Category Group Image */}
                <div className="w-full h-64 bg-muted/20 relative overflow-hidden border-b border-border/50">
                  <Image 
                    src={cat.image}
                    alt={cat.name}
                    fill
                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 33vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                  {/* Overlay Badge for Total SKUs */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-border text-xs font-extrabold text-primary shadow-md z-10 flex items-center gap-1.5">
                    <PackageCheck className="w-4 h-4 text-[#7ebd0b]" />
                    <span>{catProducts.length} SKUs</span>
                  </div>
                </div>

                {/* Category Info & CTA */}
                <div className="p-8 flex flex-col gap-4 flex-grow justify-between bg-gradient-to-b from-white via-white to-muted/10">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors tracking-tight">
                        {cat.name}
                      </h3>
                      <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-sm shrink-0">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-border flex items-center justify-between text-xs font-bold text-muted-foreground group-hover:text-primary transition-colors">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#7ebd0b]" />
                      <span>Explore B2B Allocations</span>
                    </span>
                    <span className="flex items-center gap-1 font-extrabold text-primary">
                      <span>View</span>
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
