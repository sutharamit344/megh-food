import React from "react";
import Link from "next/link";
import { Cloud, Sparkles, Mail, Phone, MapPin, ArrowRight, ShieldCheck, Cpu, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#0047b3] text-white border-t border-[#003d99] relative overflow-hidden pt-16 pb-12 z-10 shadow-inner">
      {/* Background Accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-[#7ebd0b]/20 via-[#0052cc]/10 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-white p-0.5 shadow-md shadow-black/10">
                <div className="w-full h-full bg-[#0047b3] rounded-[10px] flex items-center justify-center">
                  <Cloud className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg tracking-tight text-white leading-none">
                  MEGH FOODS CANADA
                </span>
                <span className="text-[10px] font-bold tracking-widest text-[#7ebd0b] uppercase mt-0.5 flex items-center gap-1">
                  Premium Importer & Distributor <Sparkles className="w-2.5 h-2.5 text-blue-200" />
                </span>
              </div>
            </Link>

            <p className="text-blue-100 text-sm leading-relaxed max-w-sm">
              Founded in December 2016, Megh Foods Canada connects the nation with authentic Indian snacks, flours, ancient grains, and premium culinary ingredients. Driven by uncompromised quality sourcing and dedicated family-friendly service.
            </p>

            <div className="flex items-center gap-4 text-xs text-white font-medium">
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20">
                <ShieldCheck className="w-4 h-4 text-[#7ebd0b]" />
                <span>100% Quality Checked</span>
              </div>
              <div className="flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/20">
                <Heart className="w-4 h-4 text-blue-300" />
                <span>Loved in Canada</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-[#7ebd0b] uppercase tracking-wider">Navigation</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href="/" className="text-blue-100 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/categories" className="text-blue-100 hover:text-white transition-colors">Product Categories</Link></li>
              <li><Link href="/products" className="text-blue-100 hover:text-white transition-colors">Full Catalogue</Link></li>
              <li><Link href="/about" className="text-blue-100 hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="/blog" className="text-blue-100 hover:text-white transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-blue-100 hover:text-white transition-colors">Contact Portal</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-[#7ebd0b] uppercase tracking-wider">Product Lines</h4>
            <ul className="flex flex-col gap-2.5 text-sm">
              <li><Link href="/categories#flours" className="text-blue-100 hover:text-white transition-colors">Super Fine Flours</Link></li>
              <li><Link href="/categories#dalia-millets" className="text-blue-100 hover:text-white transition-colors">Dalia & Millets</Link></li>
              <li><Link href="/categories#mamra-makkai" className="text-blue-100 hover:text-white transition-colors">Mamra & Makkai</Link></li>
              <li><Link href="/categories#fryums-snacks" className="text-blue-100 hover:text-white transition-colors">Fryums & Papad</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-sm font-bold text-[#7ebd0b] uppercase tracking-wider">Corporate Office</h4>
            <ul className="flex flex-col gap-3 text-sm text-blue-100">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#7ebd0b] mt-1 shrink-0" />
                <span>Toronto Distribution Hub, Ontario, Canada</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#7ebd0b] shrink-0" />
                <span>+1 (800) 555-MEGH</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#7ebd0b] shrink-0" />
                <span>inquiries@meghfoods.ca</span>
              </li>
            </ul>

            {/* Newsletter Subscription */}
            <div className="mt-2 flex flex-col gap-2">
              <span className="text-xs font-medium text-blue-200">B2B Portal Access</span>
              <div className="flex items-center gap-2 bg-white/10 border border-white/20 rounded-xl p-1.5 focus-within:border-white transition-colors">
                <input 
                  type="email" 
                  placeholder="Enter company email..." 
                  className="bg-transparent text-xs text-white px-3 py-1.5 outline-none w-full placeholder:text-blue-300"
                />
                <button className="bg-[#7ebd0b] hover:bg-[#6ca109] text-[#0047b3] font-bold p-1.5 rounded-lg transition-colors">
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-blue-200">
          <div>
            © {new Date().getFullYear()} Megh Foods Canada Inc. All rights reserved. Rooted in India, Loved in Canada.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/about" className="hover:text-white transition-colors">Terms of Distribution</Link>
            <Link href="/contact" className="hover:text-white transition-colors">B2B Compliance</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
