"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, 
  X, 
  Package, 
  Search, 
  Phone, 
  Info, 
  BookOpen, 
  Layers, 
  Cloud, 
  ChevronRight,
  Sparkles,
  ShoppingBag
} from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { name: "Home", href: "/", icon: Cloud },
  { name: "Categories", href: "/categories", icon: Layers },
  { name: "Products", href: "/products", icon: Package },
  { name: "About Us", href: "/about", icon: Info },
  { name: "Blog", href: "/blog", icon: BookOpen },
  { name: "Contact", href: "/contact", icon: Phone },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 bg-white/95 backdrop-blur-xl border-b border-border px-6 lg:px-12",
      scrolled ? "shadow-md py-3" : "shadow-sm py-4"
    )}>
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group relative">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-primary p-0.5 shadow-md shadow-primary/20 group-hover:shadow-primary/40 transition-all duration-300">
            <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center overflow-hidden relative">
              <Cloud className="w-5 h-5 text-primary group-hover:scale-110 transition-transform duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg tracking-tight leading-none text-primary transition-colors duration-300">
              MEGH FOODS
            </span>
            <span className="text-[10px] font-bold tracking-widest uppercase mt-0.5 flex items-center gap-1 text-secondary transition-colors duration-300">
              Canada <Sparkles className="w-2.5 h-2.5 inline-block text-accent" />
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 p-1.5 rounded-xl border bg-muted/60 border-border/40 transition-all duration-300">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-2",
                  isActive 
                    ? "text-primary bg-white shadow-sm border border-border/60 font-semibold"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/50"
                )}
              >
                <Icon className={cn("w-4 h-4 transition-colors", isActive ? "text-primary" : "text-muted-foreground")} />
                <span>{item.name}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicatorLight"
                    className="absolute inset-0 rounded-lg border border-primary/20 pointer-events-none"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Action & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/products"
            className="hidden sm:flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-primary text-white shadow-lg shadow-primary/20 hover:shadow-primary/30 hover:opacity-95 transition-all duration-200"
          >
            <Search className="w-4 h-4" />
            <span>Explore Catalogue</span>
          </Link>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl border bg-muted border-border text-foreground hover:bg-muted/80 transition-colors"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 p-6 rounded-2xl bg-white border border-border shadow-2xl shadow-black/20 backdrop-blur-2xl z-50 flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={cn(
                      "flex items-center justify-between p-3 rounded-xl text-base font-medium transition-all duration-200 border",
                      isActive 
                        ? "text-primary bg-primary/5 border-primary/20 font-semibold" 
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border-transparent"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                      <span>{item.name}</span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                );
              })}
            </div>
            <div className="pt-4 border-t border-border flex flex-col gap-3">
              <Link
                href="/products"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-primary text-white font-semibold shadow-md shadow-primary/20"
              >
                <Search className="w-5 h-5" />
                <span>Explore Full Catalogue</span>
              </Link>
              <div className="text-center text-xs text-muted-foreground pt-2">
                Rooted in India, Loved in Canada.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
