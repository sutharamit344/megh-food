"use client";

import React, { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  PackageCheck, 
  Sparkles, 
  Phone, 
  Mail, 
  CheckCircle2, 
  FileText, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Share2,
  BookmarkCheck
} from "lucide-react";
import { PRODUCTS, type Product } from "@/data/products";
import { cn } from "@/lib/utils";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function ProductDetailPage({ params }: PageProps) {
  // Unwrap params using React.use()
  const { id } = use(params);

  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  // Get related products from the same category
  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="flex flex-col w-full pt-28 pb-12 px-6 max-w-7xl mx-auto bg-background text-foreground">
      {/* Back Navigation */}
      <div className="mb-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-border text-xs font-bold text-muted-foreground hover:text-foreground shadow-sm transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Master Catalogue</span>
        </Link>
      </div>

      {/* Main Product Showcase Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
        {/* Left Visual Gallery Placeholder */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="w-full h-[450px] sm:h-[550px] rounded-3xl bg-muted/20 border border-border flex flex-col items-center justify-center relative overflow-hidden shadow-xl group">
            <Image 
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-w-1024px) 100vw, 50vw"
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-75 group-hover:opacity-60 transition-opacity duration-300" />

            {/* Badges */}
            <div className="absolute top-6 left-6 flex items-center gap-2 flex-wrap z-10">
              <span className="px-3 py-1.5 rounded-lg bg-white/90 backdrop-blur-md text-primary border border-border text-xs font-bold shadow-md uppercase tracking-wider">
                {product.packSize}
              </span>
              <span className="px-3 py-1.5 rounded-lg bg-secondary text-white text-xs font-bold shadow-md">
                100% Quality Inspected
              </span>
            </div>

            {/* Hindi Name Large Watermark */}
            {product.hindiName && (
              <div className="absolute bottom-6 right-6 px-4 py-2 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-2xl font-bold text-white shadow-lg z-10">
                {product.hindiName}
              </div>
            )}
          </div>

          {/* Sub Gallery / Guarantee Cards */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-white border border-border flex flex-col items-center text-center gap-2 shadow-sm">
              <ShieldCheck className="w-6 h-6 text-secondary" />
              <span className="text-xs font-bold text-foreground">CFIA Compliant</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-border flex flex-col items-center text-center gap-2 shadow-sm">
              <Truck className="w-6 h-6 text-primary" />
              <span className="text-xs font-bold text-foreground">B2B Dispatch</span>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-border flex flex-col items-center text-center gap-2 shadow-sm">
              <FileText className="w-6 h-6 text-accent" />
              <span className="text-xs font-bold text-foreground">Batch Tested</span>
            </div>
          </div>
        </motion.div>

        {/* Right Details & Inquiry Panel */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="lg:col-span-6 flex flex-col gap-8 bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-md relative"
        >
          {/* Header Info */}
          <div className="flex flex-col gap-4 border-b border-border pb-8">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <span className="text-xs font-bold text-primary uppercase tracking-widest px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                Segment: {product.category}
              </span>
              <div className="flex items-center gap-2">
                <button className="p-2 rounded-xl bg-background border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shadow-sm">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-xl bg-background border border-border hover:bg-muted text-muted-foreground hover:text-foreground transition-colors shadow-sm">
                  <BookmarkCheck className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-foreground tracking-tight">
              {product.name}
            </h1>

            {product.hindiName && (
              <span className="text-xl font-bold text-muted-foreground">
                Authentic Designation: <span className="text-primary">{product.hindiName}</span>
              </span>
            )}

            <p className="text-base text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Specifications Matrix */}
          <div className="flex flex-col gap-4">
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
              <FileText className="w-4 h-4 text-primary" />
              <span>Logistics & Packaging Matrix</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-background border border-border flex flex-col gap-1 shadow-sm">
                <span className="text-xs text-muted-foreground font-bold uppercase">Standard Pack Size</span>
                <span className="text-base font-extrabold text-foreground">{product.packSize}</span>
              </div>
              <div className="p-4 rounded-2xl bg-background border border-border flex flex-col gap-1 shadow-sm">
                <span className="text-xs text-muted-foreground font-bold uppercase">Availability Status</span>
                <span className="text-base font-extrabold text-secondary flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> In Stock (Toronto/Vancouver)
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {product.tags.map(tag => (
                <span key={tag} className="text-xs font-bold px-3 py-1.5 rounded-xl bg-primary/10 text-primary border border-primary/20 shadow-sm">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Inquiry CTAs */}
          <div className="flex flex-col gap-4 pt-8 border-t border-border">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-[#7ebd0b]/10 border border-[#7ebd0b]/30 text-foreground">
              <Sparkles className="w-6 h-6 text-[#7ebd0b] shrink-0" />
              <div className="flex flex-col">
                <span className="text-sm font-bold">Direct Wholesale Inquiry</span>
                <span className="text-xs text-muted-foreground">Get specialized B2B container pricing and scheduled delivery allocations.</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a 
                href={`https://wa.me/1800555MEGH?text=Hi Megh Foods Canada, I am inquiring about SKU: ${encodeURIComponent(product.name)} (${product.packSize})`}
                target="_window"
                className="w-full sm:w-1/2 py-4 rounded-xl bg-[#7ebd0b] hover:bg-[#6ca109] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-[#7ebd0b]/20 hover:scale-[1.02] transition-all"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Live Inquiry</span>
              </a>

              <Link
                href={`/contact?sku=${product.id}`}
                className="w-full sm:w-1/2 py-4 rounded-xl bg-primary hover:bg-primary/90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all"
              >
                <Mail className="w-4 h-4" />
                <span>Request B2B Quote</span>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <div className="flex flex-col gap-8 pt-16 border-t border-border">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-bold text-primary uppercase tracking-widest">Category Ecosystem</span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">Related SKUs in {product.category}</h2>
            </div>
            <Link 
              href={`/products?category=${product.category}`}
              className="text-xs font-bold text-primary hover:text-secondary transition-colors flex items-center gap-1"
            >
              <span>View All {product.category} SKUs</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map(rel => (
              <motion.div
                key={rel.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3 }}
                className="group relative flex flex-col bg-white rounded-3xl border border-border hover:border-primary/50 shadow-md hover:shadow-xl transition-all duration-500 overflow-hidden justify-between"
              >
                {/* Link wrapper covering the entire card */}
                <Link href={`/products/${rel.id}`} className="absolute inset-0 z-20" />

                {/* Product Image Edge-to-Edge */}
                <div className="w-full h-64 bg-muted/20 relative overflow-hidden border-b border-border/50">
                  <Image 
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-w-768px) 100vw, (max-w-1200px) 50vw, 25vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />

                  {/* Top Right Badge: Pack Size */}
                  <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-md border border-border text-xs font-extrabold text-primary shadow-md z-10 flex items-center gap-1.5">
                    <PackageCheck className="w-4 h-4 text-[#7ebd0b]" />
                    <span>{rel.packSize}</span>
                  </div>

                  {/* Bottom Right Badge: Hindi Name */}
                  {rel.hindiName && (
                    <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-xs font-bold text-white shadow-md z-10">
                      {rel.hindiName}
                    </div>
                  )}
                </div>

                {/* Product Info & CTA */}
                <div className="p-8 flex flex-col gap-4 flex-grow justify-between bg-gradient-to-b from-white via-white to-muted/10">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      {rel.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-2xl font-extrabold text-foreground group-hover:text-primary transition-colors tracking-tight">
                        {rel.name}
                      </h3>
                      <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-500 shadow-sm shrink-0">
                        <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                      {rel.description}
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
        </div>
      )}
    </div>
  );
}
