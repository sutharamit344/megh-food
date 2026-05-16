"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Cpu, 
  Truck, 
  Globe, 
  ChevronRight, 
  Star, 
  Search,
  CheckCircle2,
  Building2,
  PackageCheck,
  Ship,
  Calendar,
  Phone,
  MessageSquare,
  ChevronLeft
} from "lucide-react";
import { CATEGORIES, PRODUCTS, COMPANY_STATS, TESTIMONIALS, WHY_CHOOSE_US, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

// Helper icon map for dynamic rendering
const ICON_MAP: { [key: string]: React.ReactNode } = {
  Cpu: <Cpu className="w-6 h-6 text-primary" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6 text-secondary" />,
  Truck: <Truck className="w-6 h-6 text-primary" />,
  Globe: <Globe className="w-6 h-6 text-primary" />,
  Calendar: <Calendar className="w-6 h-6 text-primary" />,
  Building2: <Building2 className="w-6 h-6 text-primary" />,
  Ship: <Ship className="w-6 h-6 text-secondary" />,
  PackageCheck: <PackageCheck className="w-6 h-6 text-primary" />
};

const HERO_SLIDES = [
  {
    id: 1,
    title: "Super Fine Besan & Traditional Flours",
    subtitle: "Impeccably milled in Central India, preserving cellular nutrient density and authentic aroma for premium Canadian kitchens.",
    badge: "100% Quality Sourced",
    image: "/images/hero_banner_main.png",
    cta: "Explore Flour Matrix",
    href: "/products?category=flours"
  },
  {
    id: 2,
    title: "Artisanal Fryums & Pani Puri Pellets",
    subtitle: "100% puffing guarantee street food grade foochka pellets and cumin-studded Rajasthani khichiya papads.",
    badge: "High Demand Imports",
    image: "/images/cat_fryums.png",
    cta: "Explore Fryums & Snacks",
    href: "/products?category=fryums-snacks"
  },
  {
    id: 3,
    title: "Crisp Mamra & Premium Corn Snacks",
    subtitle: "Pristine puffed rice and premium corn snacks sourced directly from prime agricultural regions.",
    badge: "Authentic Snacking",
    image: "/images/cat_mamra.png",
    cta: "Explore Mamra & Snacks",
    href: "/products?category=mamra-makkai"
  }
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<string>("all");
  const [currentSlide, setCurrentSlide] = useState<number>(0);

  // Auto-advance banner slider every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const filteredProducts = activeTab === "all" 
    ? PRODUCTS.filter(p => p.featured)
    : PRODUCTS.filter(p => p.category === activeTab);

  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= HERO BANNER SLIDER SECTION ================= */}
      <section className="relative w-full min-h-[75vh] md:min-h-[85vh] min-w-full flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Image with elegant light dark gradient overlay to make text visible while keeping image fully visible */}
            <Image 
              src={slide.image} 
              alt={slide.title}
              fill
              priority
              className="object-cover object-center scale-105 animate-pulse-slow"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/10" />
          </motion.div>
        </AnimatePresence>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-6 pt-36 pb-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          <motion.div 
            key={`content-${slide.id}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 flex flex-col gap-6 max-w-2xl"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm w-fit">
              <Sparkles className="w-3.5 h-3.5 text-[#7ebd0b]" />
              <span className="text-xs font-bold tracking-wider text-white uppercase">
                {slide.badge}
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
              {slide.title.split("&")[0]}
              {slide.title.includes("&") && (
                <span className="text-[#7ebd0b]">
                  & {slide.title.split("&")[1]}
                </span>
              )}
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-blue-100 font-medium leading-relaxed max-w-xl">
              {slide.subtitle}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <Link 
                href={slide.href} 
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm bg-primary text-white shadow-xl shadow-primary/30 hover:bg-primary/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 group"
              >
                <span>{slide.cta}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                href="/contact" 
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white/20 shadow-sm transition-all duration-200 flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#7ebd0b]" />
                <span>B2B Partner Portal</span>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Slider Controls (Arrows & Dots) */}
        <div className="absolute bottom-6 left-6 right-6 max-w-7xl mx-auto flex items-center justify-between z-20 pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto bg-white/90 backdrop-blur-md p-1.5 rounded-2xl border border-border shadow-sm">
            {HERO_SLIDES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSlide(idx)}
                className={cn(
                  "w-6 h-2 rounded-full transition-all duration-300",
                  currentSlide === idx ? "bg-primary w-10" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                )}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)}
              className="p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-border text-foreground hover:bg-white transition-all shadow-sm"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4 text-primary" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
              className="p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-border text-foreground hover:bg-white transition-all shadow-sm"
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4 text-primary" />
            </button>
          </div>
        </div>
      </section>

      {/* ================= PREMIUM STATISTICS SECTION ================= */}
      <section className="py-16 bg-white border-b border-border/60 relative z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {COMPANY_STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col p-6 rounded-2xl bg-background/50 border border-border hover:border-primary/30 transition-all duration-300 group shadow-sm"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-semibold text-muted-foreground">{stat.label}</span>
                <div className="p-2 rounded-xl bg-white border border-border group-hover:border-primary/50 transition-colors shadow-sm">
                  {ICON_MAP[stat.icon]}
                </div>
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-xs font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-lg w-fit border border-secondary/20">
                {stat.change}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CATEGORY SHOWCASE ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
            Premium Segment Taxonomy
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Explore Our Product Categories
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            A comprehensive, meticulously organized assortment of premium Indian culinary and cultural imports designed for high-end retail and distribution.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORIES.slice(0, 3).map((cat, idx) => {
            const catProducts = PRODUCTS.filter(p => p.category === cat.id);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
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

        {/* View All Categories Button */}
        <div className="mt-16 text-center">
          <Link 
            href="/categories"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
          >
            <Sparkles className="w-5 h-5 text-white" />
            <span>Explore All Master Categories</span>
          </Link>
        </div>
      </section>

      {/* ================= PRODUCT ECOSYSTEM SECTION ================= */}
      <section className="py-24 bg-white border-y border-border/60 relative z-10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-16">
            <div className="flex flex-col gap-3 text-center md:text-left">
              <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit mx-auto md:mx-0">
                Live Inventory Feed
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
                Featured Catalogue SKUs
              </h2>
            </div>

            {/* Category Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 bg-background p-2 rounded-2xl border border-border shadow-sm">
              <button
                onClick={() => setActiveTab("all")}
                className={cn(
                  "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200",
                  activeTab === "all" 
                    ? "bg-primary text-white shadow-md shadow-primary/20" 
                    : "text-muted-foreground hover:text-foreground hover:bg-white"
                )}
              >
                Featured Highlights
              </button>
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveTab(cat.id)}
                  className={cn(
                    "px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-200",
                    activeTab === cat.id 
                      ? "bg-primary text-white shadow-md shadow-primary/20" 
                      : "text-muted-foreground hover:text-foreground hover:bg-white"
                  )}
                >
                  {cat.name.replace("Premium ", "")}
                </button>
              ))}
            </div>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.slice(0, 3).map((product) => (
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
          </div>

          {/* View All Button */}
          <div className="mt-16 text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all"
            >
              <Search className="w-5 h-5 text-white" />
              <span>Explore All 120+ Catalogue SKUs</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ================= WHY MEGH FOODS SECTION ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs font-bold text-secondary uppercase tracking-widest px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
            Enterprise Advantage
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Why Megh Foods Canada
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            We combine decades of traditional agricultural expertise with an elite cloud-managed import infrastructure to deliver unmatched reliability.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {WHY_CHOOSE_US.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="premium-card p-8 rounded-2xl flex items-start gap-6 group"
            >
              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 group-hover:bg-primary group-hover:scale-110 transition-all duration-300 shrink-0 shadow-sm text-primary group-hover:text-white">
                {ICON_MAP[item.icon]}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TRUSTED DISTRIBUTION NETWORK SECTION ================= */}
      <section className="py-24 bg-white border-y border-border/60 relative z-10 shadow-sm overflow-hidden">
        {/* Warm Background Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20 w-fit">
                Global Logistics Hub
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight leading-[1.1]">
                Trusted Coast-to-Coast Distribution Network
              </h2>
              <p className="text-muted-foreground text-base leading-relaxed">
                Our advanced supply chain spans major Canadian provinces, ensuring supermarkets, regional distributors, and wholesale partners receive pristine shipments without delay.
              </p>

              <div className="flex flex-col gap-4 pt-4">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
                  <Truck className="w-6 h-6 text-secondary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">Eastern Fulfillment Hub</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Serving Ontario, Quebec, and the Maritime provinces with 24-hr B2B dispatch.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-background border border-border shadow-sm">
                  <Ship className="w-6 h-6 text-primary shrink-0" />
                  <div>
                    <h4 className="font-bold text-foreground text-sm">Western Fulfillment Hub</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">Serving British Columbia, Alberta, and the Prairies via direct trans-oceanic import lines.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Live Distribution Map Graphic */}
            <div className="lg:col-span-7 bg-background rounded-2xl border border-border p-8 shadow-md relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
              <div className="absolute inset-0 bg-subtle-grid opacity-50" />
              <div className="relative z-10 w-full flex flex-col items-center gap-8 text-center">
                <Globe className="w-20 h-20 text-primary animate-pulse" />
                <div className="flex flex-col gap-2 max-w-md">
                  <h3 className="text-2xl font-bold text-foreground">Active Trans-Pacific Corridors</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Continuous monitoring of cargo vessels from Mumbai and Mundra ports directly to Vancouver and Montreal terminals.
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-border text-xs font-bold text-primary shadow-sm">📍 Toronto Hub</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-border text-xs font-bold text-primary shadow-sm">📍 Vancouver Hub</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-border text-xs font-bold text-primary shadow-sm">📍 Calgary Hub</span>
                  <span className="px-3 py-1.5 rounded-lg bg-white border border-border text-xs font-bold text-primary shadow-sm">📍 Montreal Hub</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TESTIMONIALS ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex flex-col items-center text-center gap-4 mb-16">
          <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Client Endorsements
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Trusted by Canadian Enterprise
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            Hear directly from supermarket proprietors, regional distributors, and community leaders who rely on Megh Foods Canada every single day.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((test, idx) => (
            <motion.div
              key={test.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="premium-card p-8 rounded-2xl flex flex-col justify-between relative group"
            >
              <div className="flex flex-col gap-6">
                {/* Rating Stars */}
                <div className="flex items-center gap-1">
                  {[...Array(test.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>

                <p className="text-sm text-foreground/90 leading-relaxed italic">
                  "{test.quote}"
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-border flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-foreground text-base">{test.author}</h4>
                  <p className="text-xs text-primary font-bold">{test.role}</p>
                </div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-background border border-border text-muted-foreground shadow-sm">
                  {test.location}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT CTA & WHATSAPP ================= */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full mb-12">
        <div className="relative rounded-3xl bg-[#0047b3] p-12 sm:p-16 text-center overflow-hidden shadow-2xl flex flex-col items-center gap-8 border border-[#003d99]">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-subtle-grid opacity-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#7ebd0b]/20 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center gap-4 max-w-3xl">
            <span className="px-4 py-1.5 rounded-full text-xs font-bold bg-[#7ebd0b] text-[#0047b3] uppercase tracking-widest shadow-md">
              B2B Onboarding Portal
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.1]">
              Ready to Upgrade Your Inventory Supply?
            </h2>
            <p className="text-base sm:text-lg text-blue-100 font-medium max-w-2xl leading-relaxed">
              Partner with Megh Foods Canada today for direct container pricing, custom bulk packaging, and scheduled replenishment.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link 
              href="/contact" 
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base bg-white text-[#0047b3] hover:bg-blue-50 shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <span>Connect with Sales Team</span>
              <ArrowRight className="w-5 h-5 text-[#0047b3]" />
            </Link>
            <a 
              href="https://wa.me/1800555MEGH" 
              target="_window"
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base bg-[#7ebd0b] hover:bg-[#6ca109] text-white shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2"
            >
              <Phone className="w-5 h-5" />
              <span>WhatsApp Live Inquiry</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
