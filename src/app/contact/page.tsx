"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  CheckCircle2, 
  Building2, 
  Clock, 
  Globe, 
  MessageSquare,
  Sparkles,
  ArrowRight
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState<boolean>(false);
  const [formData, setFormData] = useState({
    companyName: "",
    contactPerson: "",
    email: "",
    phone: "",
    inquiryType: "wholesale",
    estimatedVolume: "container",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API submission
    setFormSubmitted(true);
  };

  return (
    <div className="flex flex-col w-full bg-background text-foreground">
      {/* ================= CONTACT HERO BANNER ================= */}
      <section className="relative w-full h-[50vh] min-h-[420px] flex items-center justify-center overflow-hidden bg-black/90 border-b border-border/60">
        <Image 
          src="/images/about_banner.png" 
          alt="Cargo Logistics Port"
          fill
          priority
          className="object-cover object-center opacity-75 scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/40" />

        <div className="max-w-3xl mx-auto px-6 relative z-10 flex flex-col items-center text-center gap-3 pt-32 pb-16">
          <span className="text-xs font-bold text-white uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 shadow-sm">
            B2B Procurement Portal
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Partner With Megh Foods
          </h1>
          <p className="text-blue-100 text-sm sm:text-base leading-relaxed font-medium">
            Establish direct wholesale container pricing, custom bulk packaging contracts, and scheduled replenishment pipelines across Canada.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-20 w-full flex flex-col gap-24">
        {/* Main Split Layout Console */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Corporate Office & Hubs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col gap-8 bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-md relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />

            <div className="flex flex-col gap-4 relative z-10">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-sm">
                  <Building2 className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold text-foreground tracking-tight">Corporate Headquarters</h3>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Our national distribution network is orchestrated from our primary distribution hubs in Eastern and Western Canada, guaranteeing rapid replenishment.
              </p>
            </div>

            {/* Hub Details */}
            <div className="flex flex-col gap-6 border-y border-border py-6 relative z-10">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-foreground text-sm">Toronto Distribution Hub (Eastern Canada)</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Serving Ontario, Quebec, and Maritime supermarket networks with 24-hr fulfillment dispatch.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Globe className="w-5 h-5 text-primary shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-foreground text-sm">Vancouver Distribution Hub (Western Canada)</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Managing trans-Pacific container entries and direct supply to British Columbia and Alberta.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-secondary shrink-0 mt-1" />
                <div className="flex flex-col gap-1">
                  <h4 className="font-bold text-foreground text-sm">Operational Hours</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">Monday – Friday: 8:00 AM – 6:00 PM EST <br /> Saturday Dispatch: By scheduled appointment.</p>
                </div>
              </div>
            </div>

            {/* Direct Contact Channels */}
            <div className="flex flex-col gap-4 relative z-10">
              <h4 className="text-xs font-bold text-primary uppercase tracking-widest">Instant Communication Channels</h4>
              <div className="flex flex-col gap-3">
                <a 
                  href="tel:1800555MEGH" 
                  className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-primary transition-colors group shadow-sm"
                >
                  <Phone className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Toll-Free Hotline</span>
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">+1 (800) 555-MEGH</span>
                  </div>
                </a>

                <a 
                  href="mailto:inquiries@meghfoods.ca" 
                  className="flex items-center gap-3 p-4 rounded-xl bg-background border border-border hover:border-primary transition-colors group shadow-sm"
                >
                  <Mail className="w-5 h-5 text-secondary group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="text-xs text-muted-foreground">Corporate Email Inquiries</span>
                    <span className="text-sm font-bold text-foreground group-hover:text-primary transition-colors">inquiries@meghfoods.ca</span>
                  </div>
                </a>

                <a 
                  href="https://wa.me/1800555MEGH" 
                  target="_window"
                  className="flex items-center gap-3 p-4 rounded-xl bg-[#7ebd0b]/10 border border-[#7ebd0b]/20 hover:bg-[#7ebd0b]/20 transition-colors group shadow-sm"
                >
                  <MessageSquare className="w-5 h-5 text-[#7ebd0b] group-hover:scale-110 transition-transform" />
                  <div className="flex flex-col">
                    <span className="text-xs text-[#7ebd0b] font-bold">WhatsApp Live Inquiry</span>
                    <span className="text-sm font-bold text-foreground">Connect with Procurement Desk</span>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: B2B Onboarding Form Console */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border border-border shadow-md relative"
          >
            {formSubmitted ? (
              <div className="flex flex-col items-center justify-center text-center gap-6 py-16">
                <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shadow-sm">
                  <CheckCircle2 className="w-10 h-10 animate-bounce" />
                </div>
                <div className="flex flex-col gap-2 max-w-md">
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">B2B Application Received</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Thank you for initiating a partnership with Megh Foods Canada. Our regional procurement desk will review your estimated volume and contact you within 24 business hours.
                  </p>
                </div>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="px-6 py-3 rounded-xl bg-primary text-white font-bold text-xs shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all mt-4"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2 border-b border-border pb-6">
                  <h3 className="text-2xl font-bold text-foreground tracking-tight">Wholesale Account Application</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Please provide your corporate distribution details below to establish an authorized commercial trading profile.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Company Name */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Company / Supermarket Name *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Maple Indian Supermarket"
                      value={formData.companyName}
                      onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    />
                  </div>

                  {/* Contact Person */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Primary Contact Person *</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Rajesh Patel"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({...formData, contactPerson: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Corporate Email Address *</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. procurement@maplesupermarket.ca"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    />
                  </div>

                  {/* Phone */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Direct Phone Number *</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +1 (416) 555-0192"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Inquiry Type */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Nature of Business</label>
                    <select
                      value={formData.inquiryType}
                      onChange={(e) => setFormData({...formData, inquiryType: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs font-bold text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    >
                      <option value="wholesale">Supermarket / Grocery Retail</option>
                      <option value="distribution">Regional Master Distribution</option>
                      <option value="hospitality">Hospitality / Foodservice Procurement</option>
                      <option value="restaurant">Restaurant Group / Commercial Kitchen</option>
                    </select>
                  </div>

                  {/* Estimated Volume */}
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-foreground uppercase tracking-wider">Estimated Annual Volume</label>
                    <select
                      value={formData.estimatedVolume}
                      onChange={(e) => setFormData({...formData, estimatedVolume: e.target.value})}
                      className="px-4 py-3 bg-background rounded-xl border border-border text-xs font-bold text-foreground outline-none focus:border-primary transition-colors shadow-sm"
                    >
                      <option value="container">Full Marine Container (FCL)</option>
                      <option value="pallets">Multiple Pallet LCL Shipments</option>
                      <option value="monthly">Monthly Regional Hub Replenishment</option>
                      <option value="initial">Initial Evaluation Order</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-foreground uppercase tracking-wider">Custom Procurement Requirements</label>
                  <textarea 
                    rows={4}
                    placeholder="Specify target SKU lines (e.g. Super Fine Besan, Foochka pellets, Handcrafted Mandirs), custom packaging sizes, or delivery schedules..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="px-4 py-3 bg-background rounded-xl border border-border text-xs text-foreground outline-none focus:border-primary transition-colors shadow-sm resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-bold text-xs uppercase tracking-widest bg-primary text-white shadow-lg shadow-primary/20 hover:bg-primary/90 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 flex items-center justify-center gap-2 mt-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Wholesale Application</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
