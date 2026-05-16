"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  Cpu, 
  Truck, 
  Globe, 
  Ship, 
  Sparkles, 
  Building2, 
  CheckCircle2,
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import { TIMELINE, WHY_CHOOSE_US, COMPANY_STATS } from "@/data/products";
import { cn } from "@/lib/utils";

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "Agritech Quality Sourcing",
    description: "Partnering exclusively with top-tier agricultural producers across Gujarat, Rajasthan, and Central India to select premier quality raw commodities.",
    icon: Cpu
  },
  {
    step: "02",
    title: "Micronized Ultra-Fine Milling",
    description: "State-of-the-art milling facilities process ancient grains and legumes into perfectly graded flours while preserving cellular nutrient density.",
    icon: Layers
  },
  {
    step: "03",
    title: "Trans-Pacific Cold Chain",
    description: "Hermetically sealed, climate-monitored marine containers transport commodities across the Pacific directly to Canadian ports.",
    icon: Ship
  },
  {
    step: "04",
    title: "Automated Hub Distribution",
    description: "Eastern and Western Canadian fulfillment centers execute rapid B2B dispatch to supermarkets, wholesalers, and hospitality partners.",
    icon: Truck
  }
];

export default function AboutPage() {
  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= ABOUT HERO BANNER ================= */}
      <section className="relative w-full h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <Image 
          src="/images/about_banner.png" 
          alt="Cargo Ship Arriving in Canada"
          fill
          priority
          className="object-cover object-center opacity-75 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-4 pt-32 pb-16">
          <span className="text-xs font-bold text-white uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            Corporate Heritage & Architecture
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Rooted in India, <span className="text-[#7ebd0b]">Loved in Canada.</span>
          </h1>
          <p className="text-blue-100 text-sm sm:text-base max-w-2xl leading-relaxed font-medium">
            Founded in December 2016, Megh Foods Canada has grown into a premier national distribution powerhouse for authentic Indian commodities.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20 w-full flex flex-col gap-24">
        {/* Storytelling Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-6 bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-md relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-sm">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-foreground">Our Trans-Pacific Mission</h3>
            </div>
            <p className="text-foreground/90 text-base leading-relaxed">
              As the Indian diaspora expands across Canadian provinces, the demand for uncompromised, authentic culinary ingredients has never been higher. Megh Foods Canada bridges this gap by maintaining an elite supply chain that imports prime flours, snacks, and ancient grains directly from master producers in India.
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Beyond everyday grocery essentials, we recognize the deep culinary heritage of our community. We take immense pride in supplying specialized regional flours, ancient millets, and authentic snacking pellets, catering to diverse culinary needs nationwide.
            </p>
            <div className="pt-4 border-t border-border flex items-center gap-6 text-sm text-foreground font-bold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary" />
                <span>Uncompromised Purity</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>Nationwide Consistency</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="premium-card p-8 rounded-2xl flex flex-col justify-between group">
                <span className="text-xs font-bold text-muted-foreground mb-4 block">{stat.label}</span>
                <div>
                  <div className="text-4xl font-extrabold text-foreground tracking-tight mb-2">{stat.value}</div>
                  <div className="text-xs font-bold text-secondary bg-secondary/10 px-3 py-1 rounded-lg w-fit border border-secondary/20">{stat.change}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Import/Export Workflow Section */}
        <div className="flex flex-col items-center text-center gap-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Global Logistics Engine
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Our Import & Distribution Workflow
          </h2>
          <p className="text-muted-foreground text-base max-w-2xl">
            A seamless 4-stage operational architecture designed to maintain absolute cold chain integrity and batch-to-batch consistency.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {WORKFLOW_STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="premium-card p-8 rounded-2xl flex flex-col justify-between relative group"
              >
                <div className="absolute top-6 right-6 text-3xl font-extrabold text-muted/60 select-none group-hover:text-primary/20 transition-colors">
                  {step.step}
                </div>
                <div className="flex flex-col gap-6 relative z-10">
                  <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 w-fit group-hover:scale-110 transition-transform shadow-sm">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Modern Timeline Layout */}
        <div className="flex flex-col items-center text-center gap-4">
          <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            Corporate Milestone Progression
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
            Evolution of Megh Foods Canada
          </h2>
        </div>

        <div className="max-w-4xl mx-auto w-full flex flex-col gap-8 relative">
          {/* Vertical Timeline Line */}
          <div className="absolute top-0 bottom-0 left-6 sm:left-1/2 w-0.5 bg-border -translate-x-1/2 hidden sm:block" />

          {TIMELINE.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={cn(
                  "flex items-center gap-8 relative w-full",
                  isEven ? "sm:flex-row" : "sm:flex-row-reverse"
                )}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 sm:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-white -translate-x-1/2 z-10 shadow-md hidden sm:block" />

                {/* Content Card */}
                <div className="w-full sm:w-1/2 premium-card p-8 rounded-2xl group">
                  <span className="px-3 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs font-bold text-primary mb-3 inline-block shadow-sm">
                    {item.year}
                  </span>
                  <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust & Quality Visuals Bottom CTA */}
        <div className="p-12 rounded-3xl bg-[#0047b3] text-white border border-[#003d99] shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-8 relative overflow-hidden">
          <div className="absolute inset-0 bg-subtle-grid opacity-20" />
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#7ebd0b]/20 blur-[100px] rounded-full pointer-events-none" />
          <div className="flex flex-col gap-4 relative z-10 max-w-xl text-center sm:text-left">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Ready to Partner With a Trusted Importer?</h3>
            <p className="text-sm text-blue-100 leading-relaxed">Access our live B2B wholesale pricing, secure scheduled replenishment, and explore our complete inventory of 120+ premium SKUs.</p>
          </div>
          <div className="relative z-10 flex items-center gap-4 w-full sm:w-auto justify-center">
            <Link href="/contact" className="px-8 py-4 rounded-xl font-bold text-sm bg-white text-[#0047b3] shadow-lg hover:bg-blue-50 transition-all flex items-center gap-2">
              <span>B2B Portal Access</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
