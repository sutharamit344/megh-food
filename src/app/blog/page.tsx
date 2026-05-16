"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { 
  Calendar, 
  Clock, 
  User, 
  ArrowRight, 
  Search, 
  Sparkles, 
  BookOpen, 
  Filter
} from "lucide-react";
import { BLOG_POSTS, type BlogPost } from "@/data/products";
import { cn } from "@/lib/utils";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = ["all", "Tech & Supply Chain", "Quality & Nutrition", "Culture & Community"];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCat = selectedCategory === "all" || post.category === selectedCategory;
    const matchesSearch = searchQuery === "" || 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= BLOG HERO BANNER ================= */}
      <section className="relative w-full h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <Image 
          src="/images/products_banner.png" 
          alt="Supply Chain & Warehouse Insights"
          fill
          priority
          className="object-cover object-center opacity-75 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-3 pt-32 pb-16">
          <span className="text-xs font-bold text-white uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            Agritech & Supply Chain Insights
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Megh Foods Editorial
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium backdrop-blur-md bg-black/40 p-4 rounded-2xl border border-white/20 shadow-lg">
            Explore advanced B2B trans-Pacific shipping analytics, traditional Indian stone-milling science, and community cultural procurement updates.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-12 w-full flex flex-col gap-16">
        {/* Search & Category Filter Console */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-3xl mx-auto bg-white p-3 rounded-2xl border border-border shadow-md -mt-20 relative z-20">
          <div className="flex items-center gap-3 px-3 py-2 w-full sm:w-1/2 bg-background rounded-xl border border-border focus-within:border-primary transition-colors">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search editorial insights..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-xs text-foreground outline-none w-full"
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-1/2 overflow-x-auto pb-2 sm:pb-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shadow-sm",
                  selectedCategory === cat 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "bg-background text-muted-foreground hover:text-foreground border border-border"
                )}
              >
                {cat === "all" ? "All Publications" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Insight Card (First Post) */}
        {filteredPosts.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-12 rounded-3xl bg-[#0047b3] text-white border border-[#003d99] shadow-xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 group"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#7ebd0b]/20 blur-[120px] rounded-full pointer-events-none" />
            
            <div className="flex flex-col gap-6 relative z-10 lg:w-3/5">
              <div className="flex items-center gap-3 text-xs font-bold text-[#0047b3] bg-[#7ebd0b] px-3 py-1 rounded-full w-fit shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Featured Publication</span>
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.2]">
                {filteredPosts[0].title}
              </h2>

              <p className="text-blue-100 text-sm sm:text-base leading-relaxed max-w-xl">
                {filteredPosts[0].excerpt}
              </p>

              <div className="flex items-center gap-6 text-xs text-blue-200 border-t border-white/10 pt-6 mt-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#7ebd0b]" />
                  <span>{filteredPosts[0].date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#7ebd0b]" />
                  <span>{filteredPosts[0].readTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#7ebd0b]" />
                  <span>{filteredPosts[0].author}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href={`/blog#${filteredPosts[0].id}`}
                  className="px-8 py-4 rounded-xl bg-white text-[#0047b3] hover:bg-blue-50 font-bold text-xs flex items-center gap-2 shadow-lg hover:scale-[1.02] transition-all duration-300 w-fit"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Simulated Article Graphic */}
            <div className="lg:w-2/5 w-full bg-black/20 backdrop-blur-md rounded-2xl border border-white/10 p-8 shadow-inner flex flex-col items-center justify-center min-h-[300px] relative z-10">
              <BookOpen className="w-20 h-20 text-[#7ebd0b] animate-pulse" />
              <span className="text-xs font-bold text-blue-200 mt-4 tracking-widest uppercase">Trans-Pacific AI Analytics</span>
            </div>
          </motion.div>
        )}

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
          {filteredPosts.slice(1).map((post, idx) => (
            <motion.div
              key={post.id}
              id={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="premium-card p-8 rounded-2xl flex flex-col justify-between group overflow-hidden relative"
            >
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-primary" />

              <div className="flex flex-col gap-6">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                    {post.category}
                  </span>
                  <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-secondary" />
                    {post.readTime}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-3 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-6 mt-8 border-t border-border flex items-center justify-between text-xs text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  <span>{post.date}</span>
                </div>
                <span className="font-bold text-primary group-hover:translate-x-1 transition-transform flex items-center gap-1">
                  <span>Read</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
