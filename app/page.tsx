"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles, Cake, Clock, Heart } from "lucide-react";
import { siteConfig } from "@/site.config";
import {
  getFeaturedProducts,
  getCategoryCounts,
  testimonials,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { CategoryChip } from "@/components/CategoryChip";

const categoryIcons: Record<string, string> = {
  "Wedding Cake": "💒",
  "Birthday Cake": "🎂",
  "Anniversary Cake": "💝",
  "Photo Cake": "📸",
  Cookies: "🍪",
  "Bread & Pastries": "🥐",
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" as const },
  }),
};

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const categoryCounts = getCategoryCounts();

  return (
    <>
      {/* ─── HERO SECTION ───────────────────────────────────── */}
      <section className="relative min-h-[85vh] flex items-center pt-8 pb-24 lg:pb-16 overflow-visible bg-background">
        {/* Decorative floating hand-drawn elements */}
        <div className="absolute top-[10%] left-[5%] text-accent/25 text-3xl select-none animate-float-slow hidden md:block">
          ✨
        </div>
        <div className="absolute bottom-[10%] left-[20%] text-secondary/25 text-4xl select-none animate-wiggle-slow hidden md:block">
          🌾
        </div>
        <div className="absolute top-[20%] right-[45%] text-soft/30 text-3xl select-none animate-float-slow hidden md:block">
          🧁
        </div>

        <div className="container-bakery w-full overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center overflow-visible">
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2"
              >
                <span className="text-xl">🔥</span>
                <span className="font-heading text-sm font-bold uppercase tracking-wider text-secondary">
                  House of Freshness
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="font-heading text-4xl sm:text-6xl lg:text-7xl font-extrabold text-primary leading-[1.05] tracking-tight"
              >
                BAKE THE{" "}
                <span className="inline-block px-4 py-1 sm:py-2 rounded-full border-3 sm:border-4 border-accent text-accent text-3xl sm:text-5xl lg:text-6xl font-black uppercase transform -rotate-2 bg-accent/5 hover:rotate-2 transition-transform duration-300">
                  tasty
                </span>{" "}
                CAKES{" "}
                <span className="inline-block px-3 py-1 rounded-full bg-secondary text-white text-xs sm:text-sm font-bold tracking-widest uppercase transform rotate-6 align-middle ml-2 shadow-md">
                  fresh
                </span>
              </motion.h1>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="font-heading text-2xl sm:text-4xl font-extrabold text-primary/95 tracking-tight flex flex-wrap items-center gap-2 sm:gap-3"
              >
                <span>PREMIUM CAKES AND COOKIES MADE</span>
                <span className="inline-block px-3 py-1 rounded-full bg-accent text-primary text-xs sm:text-sm font-bold uppercase tracking-wider shadow-sm">
                  100% Eggless
                </span>
                <span>FROM SCRATCH</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-primary-light text-base sm:text-lg font-body leading-relaxed max-w-xl"
              >
                We&apos;re literally obsessed with giving you more of the sweetness
                and freshness you love! Every cake is custom-crafted to
                perfection.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-wrap items-center gap-6 pt-4"
              >
                <div className="relative">
                  <Link
                    href="/cakes"
                    className="btn bg-accent text-primary hover:bg-accent-hover font-bold text-sm px-8 py-3.5 rounded-full inline-flex items-center gap-2 shadow-lg transition-transform hover:-translate-y-0.5"
                  >
                    <span>ORDER NOW 🍰</span>
                  </Link>
                  {/* Floating cookie decoration */}
                  <span className="absolute -top-3 -right-3 text-2xl animate-bounce select-none pointer-events-none">
                    🍪
                  </span>
                </div>
                <Link
                  href="/contact"
                  className="font-body text-base font-bold text-primary hover:text-accent transition-colors underline decoration-2 decoration-accent underline-offset-4"
                >
                  Place Enquiry &rarr;
                </Link>
              </motion.div>
            </div>

            {/* Right Column: Pop-out Image Card */}
            <div className="lg:col-span-5 relative flex justify-center lg:justify-end pt-16 pb-10 lg:py-0 overflow-visible">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative w-[270px] xs:w-[300px] sm:w-[350px] aspect-[4/5] bg-accent rounded-[32px] shadow-lg flex items-end overflow-visible"
              >
                {/* Floating sketch text or elements behind */}
                <div className="absolute -top-6 -left-6 bg-white/90 rounded-2xl p-3 shadow-md border border-primary/5 text-center transform -rotate-6 z-20">
                  <span className="block text-2xl">🥇</span>
                  <span className="text-[10px] font-heading font-extrabold text-primary">BEST LOCAL BAKERY</span>
                </div>

                {/* Pop-out Image that overflows the box boundary */}
                <div className="absolute inset-x-0 bottom-[-45px] top-[-60px] overflow-visible flex items-end justify-center pointer-events-none">
                  <div className="relative w-[115%] h-[120%]">
                    <Image
                      src="https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&h=1000&fit=crop"
                      alt="Tasty stacked cake"
                      fill
                      priority
                      className="object-contain drop-shadow-[0_20px_25px_rgba(58,42,34,0.35)]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CATEGORY CHIPS --- */}
      <section className="py-16 bg-white">
        <div className="container-bakery">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <motion.h2
              custom={0}
              variants={fadeUp}
              className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3"
            >
              Shop by Category
            </motion.h2>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-primary-light/60 font-body max-w-md mx-auto"
            >
              Find exactly what you&apos;re looking for — from grand wedding tiers to
              everyday cookies
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {siteConfig.categories.map((cat) => (
              <Link key={cat} href={`/cakes?category=${encodeURIComponent(cat)}`}>
                <CategoryChip
                  label={`${categoryIcons[cat] || "🍰"} ${cat}`}
                  count={categoryCounts[cat] || 0}
                />
              </Link>
            ))}
          </motion.div>
        </div>
      </section>

      {/* --- DOSE OF DELIGHT (FEATURED ITEM) --- */}
      <section className="pt-28 pb-16 lg:py-20 overflow-visible">
        <div className="container-bakery overflow-visible">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-visible">
            {/* Left side: Pop-out Image frame with spinning text */}
            <div className="lg:col-span-5 relative flex justify-center overflow-visible">
              {/* Spinning circular badge */}
              <div className="absolute -top-10 -left-6 z-20 animate-spin-slow select-none pointer-events-none hidden sm:block">
                <svg viewBox="0 0 100 100" className="w-32 h-32 text-primary">
                  <path id="circlePath" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" fill="none" />
                  <text className="text-[7.8px] font-heading font-extrabold fill-primary uppercase tracking-[0.15em]">
                    <textPath href="#circlePath">
                      • Fresh baked daily • Eggless delights • Atul Bakery
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Card Container */}
              <div className="relative w-[260px] xs:w-[280px] sm:w-[320px] aspect-[4/5] bg-soft-light rounded-[32px] overflow-visible shadow-md">
                {/* Pop-out image that overflows the top and bottom of the frame */}
                <div className="absolute inset-x-0 top-[-60px] bottom-[-20px] overflow-visible flex items-center justify-center">
                  <div className="relative w-[110%] h-[120%]">
                    <Image
                      src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&h=800&fit=crop"
                      alt="Artisan pastries popping out"
                      fill
                      className="object-contain drop-shadow-[0_15px_20px_rgba(58,42,34,0.25)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Featured Info */}
            <div className="lg:col-span-7 space-y-6">
              <span className="badge badge-secondary text-sm">Featured Item</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-primary flex items-center gap-3">
                <span>YOUR ONLY DOSE OF DELIGHT</span>
                <span className="text-3xl animate-bounce">🥐</span>
              </h2>

              <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-primary/5 space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-primary/5">
                  <div>
                    <h3 className="font-heading text-2xl font-bold text-primary">
                      Butter Croissants (Pack of 4)
                    </h3>
                    <p className="text-xs text-primary-light/50 font-body">
                      Bread & Pastries • French Butter Sourced
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-heading text-3xl font-extrabold text-secondary">
                      ₹280
                    </span>
                    <span className="badge badge-soft text-xs">Eggless Available</span>
                  </div>
                </div>

                <p className="text-sm font-body text-primary-light/70 leading-relaxed">
                  Our French-style croissants are laminated with rich, creamy butter and slow-proofed for 24 hours to achieve the perfect balance of flaky outer layers and a soft, melt-in-your-mouth center. Baked fresh daily at sunrise.
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <Link
                    href="/cakes/chocolate-croissant"
                    className="btn btn-secondary px-6 py-3 text-sm flex items-center gap-2"
                  >
                    <span>View Product Details</span>
                  </Link>
                  <a
                    href="https://wa.me/919876543210?text=Hi! I want to order the Butter Croissants (₹280)."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline px-6 py-3 text-sm flex items-center gap-2 hover:bg-primary hover:text-white"
                  >
                    <span>Enquire Now</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURED PRODUCTS --- */}
      <section className="py-20">
        <div className="container-bakery">
          <div className="flex items-end justify-between mb-12">
            <div>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-2"
              >
                Our Bestsellers ✨
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-primary-light/60 font-body"
              >
                The favourites that keep our customers coming back
              </motion.p>
            </div>
            <Link
              href="/cakes"
              className="hidden sm:inline-flex items-center gap-2 text-accent font-medium font-body hover:gap-3 transition-all"
            >
              View All <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <div className="text-center mt-10 sm:hidden">
            <Link href="/cakes" className="btn btn-primary">
              View All Cakes <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* --- STORY BANNER (WHY BAKING IS AN ART FORM) --- */}
      <section className="py-20 overflow-visible">
        <div className="container-bakery overflow-visible">
          <div className="bg-primary rounded-[40px] p-8 sm:p-12 lg:p-16 text-white relative overflow-visible shadow-xl">
            {/* Wavy line vector accent in background */}
            <div className="absolute top-8 right-12 text-white/5 text-8xl font-body select-none pointer-events-none hidden md:block">
              〰️
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-visible pt-10 lg:pt-0">
              {/* Left Column: Baker image with pop-out overflow */}
              <div className="lg:col-span-5 relative flex justify-center py-6 lg:py-0 overflow-visible">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="relative w-[260px] xs:w-[280px] sm:w-[320px] aspect-square bg-[#4A372C] rounded-[32px] overflow-visible border-4 border-primary/20 shadow-lg"
                >
                  {/* The image overflows the background container */}
                  <div className="absolute inset-x-0 bottom-0 top-[-50px] overflow-visible flex items-end justify-center">
                    <div className="relative w-[110%] h-[115%]">
                      <Image
                        src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=600&fit=crop"
                        alt="Artisan baker at work"
                        fill
                        className="object-contain rounded-b-[28px] drop-shadow-[0_15px_20px_rgba(0,0,0,0.4)]"
                      />
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Right Column: Art Form details */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2 text-accent">
                  <span className="text-xl">🎨</span>
                  <span className="font-body text-xs font-bold uppercase tracking-widest">
                    Craft & Detail
                  </span>
                </div>

                <div className="space-y-4">
                  <h2 className="font-heading text-4xl sm:text-5xl font-extrabold leading-tight text-white">
                    WHY IS BAKING
                    <br />
                    CONSIDERED AS
                    <br />
                    <span className="text-accent underline decoration-wavy decoration-secondary underline-offset-8">
                      ART FORM?
                    </span>
                  </h2>
                  
                  {/* Decorative wave accent */}
                  <div className="w-16 h-1 bg-accent/20 rounded-full" />

                  <p className="text-white/70 font-body text-base leading-relaxed">
                    Their experience plays a vital role in the way they work. Our bakers use intricate flavours, creative textures, and visual design appeal to produce a masterfully crafted, edible art piece that elevates your celebration.
                  </p>
                </div>

                <div className="pt-4">
                  <Link
                    href="/about"
                    className="btn bg-accent text-primary hover:bg-accent-hover font-bold text-sm px-8 py-3.5 rounded-full inline-flex items-center gap-2 shadow-lg"
                  >
                    <span>LEARN BAKING 👨‍🍳</span>
                  </Link>
                </div>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* --- WHY OUR ITEMS ARE SO SPECIAL (WHY CHOOSE US) --- */}
      <section className="py-20 bg-white overflow-visible">
        <div className="container-bakery overflow-visible">
          {/* Section Header with wave and button */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="max-w-xl">
              <span className="text-secondary text-sm font-bold uppercase tracking-wider block mb-2">
                Our Secret Ingredient
              </span>
              <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-primary leading-[1.1] relative">
                WHY BAKERY&apos;S ITEMS
                <br />
                IS SO SPECIAL
                <br />
                TO CUSTOMER?
                {/* Wavy line decor */}
                <span className="inline-block text-accent text-3xl ml-3 animate-wiggle-slow">
                  〰️
                </span>
              </h2>
            </div>
            <div>
              <Link
                href="/cakes"
                className="btn bg-accent text-primary hover:bg-accent-hover font-bold text-sm px-8 py-3.5 rounded-full inline-flex items-center gap-2 shadow-md"
              >
                <span>SHOP NOW 🛒</span>
              </Link>
            </div>
          </div>

          {/* Three Column Immersive Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 items-stretch overflow-visible">
            {/* Column 1: Cookie Stack with background accent (Spans 4) */}
            <div className="lg:col-span-4 bg-background rounded-[32px] p-8 flex flex-col justify-between items-center relative overflow-hidden shadow-sm border border-primary/5 min-h-[380px]">
              {/* Background decorative ring */}
              <div className="absolute top-[20%] w-48 h-48 rounded-full bg-soft/20 blur-xl pointer-events-none" />
              
              <div className="relative w-44 aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&h=500&fit=crop"
                  alt="Stack of cookies"
                  fill
                  className="object-contain drop-shadow-[0_8px_16px_rgba(58,42,34,0.15)]"
                />
              </div>

              <div className="text-center mt-6">
                <h3 className="font-heading text-xl font-bold text-primary mb-2">
                  Classic Butter Cookies
                </h3>
                <p className="text-xs text-primary-light/60 font-body max-w-xs">
                  Rich, buttery, crumbly cookies made with organic cane sugar and real pasture butter.
                </p>
              </div>
            </div>

            {/* Column 2: Praline Badge Card + Small visual (Spans 4) */}
            <div className="lg:col-span-4 flex flex-col gap-6 justify-between items-stretch">
              {/* Top Text Card */}
              <div className="bg-primary text-white rounded-[24px] p-6 shadow-md flex-1 flex flex-col justify-center relative overflow-hidden">
                <div className="absolute -top-3 -right-3 text-white/5 text-6xl">
                  🌾
                </div>
                <h4 className="font-heading text-xl font-bold leading-tight mb-2">
                  TASTE THE REAL WHEAT BAKED ITEMS.
                </h4>
                <p className="text-xs text-white/60 font-body leading-relaxed mb-4">
                  100% wholesome organic grains. Slow-fermented sourdoughs and pastries baked fresh at 5 AM.
                </p>
                <div className="font-heading text-2xl font-bold text-accent">
                  Starting at ₹120
                </div>
              </div>

              {/* Bottom Image Card */}
              <div className="relative aspect-[3/2] rounded-[24px] overflow-hidden bg-cream-dark">
                <Image
                  src="https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500&h=350&fit=crop"
                  alt="Delicious cookies box"
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Column 3: Chef Character Popping Out of Yellow Card (Spans 4) */}
            <div className="lg:col-span-4 relative flex justify-center items-end overflow-visible pt-16 lg:pt-0">
              {/* Yellow Card Frame */}
              <div className="relative w-[280px] sm:w-[320px] lg:w-full aspect-[4/5] bg-accent rounded-[32px] overflow-visible shadow-lg flex items-end">
                {/* Float tag label */}
                <div className="absolute top-4 right-4 bg-secondary text-white text-[10px] font-body font-bold py-1 px-3 rounded-full uppercase tracking-wider z-20 shadow-md">
                  Combo Pack
                </div>

                {/* Character/Chef that pops out of the top bounds of the card */}
                <div className="absolute inset-x-0 bottom-0 top-[-60px] overflow-visible flex items-end justify-center pointer-events-none">
                  <div className="relative w-[110%] h-[120%]">
                    <Image
                      src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&h=900&fit=crop"
                      alt="Chef posing with baked bread"
                      fill
                      className="object-contain rounded-b-[28px] drop-shadow-[0_15px_20px_rgba(58,42,34,0.3)]"
                    />
                  </div>
                </div>

                {/* Card overlay text block */}
                <div className="absolute bottom-4 left-4 right-4 bg-white/95 rounded-2xl p-4 shadow-md z-20 border border-primary/5 text-center">
                  <h4 className="font-heading text-base font-bold text-primary">
                    Chef Ashton Cooper
                  </h4>
                  <p className="text-[10px] font-body text-primary-light/60">
                    &ldquo;Baking is a craft in itself, we bake these delicious items with pride.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── RATING / TESTIMONIALS STRIP (WITH ENOUGH BUTTER) ──── */}
      <section className="py-16 overflow-visible bg-background">
        <div className="container-bakery overflow-visible">
          <div className="bg-[#C8E8E2]/65 rounded-[36px] p-8 sm:p-12 relative overflow-visible shadow-sm border border-soft/30">
            {/* Floating background decorative wave */}
            <div className="absolute top-[10%] right-[30%] text-soft-light text-7xl select-none pointer-events-none hidden md:block">
              🍋
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-visible">
              {/* Left Column: Heading and Chef Quote */}
              <div className="lg:col-span-7 space-y-8">
                <h2 className="font-heading text-4xl sm:text-5xl font-extrabold text-primary leading-[1.1] max-w-lg">
                  WITH ENOUGH BUTTER,
                  <br />
                  ANYTHING IS GOOD!
                </h2>

                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4 border-t border-primary/10">
                  <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center font-heading font-extrabold text-primary shadow-inner">
                    👨‍🍳
                  </div>
                  <div>
                    <p className="text-sm font-body text-primary-light/80 italic leading-relaxed max-w-md">
                      &ldquo;Our master plan is to freshen up a 200-year-old tradition. What are we dishing out next? Pure happiness.&rdquo;
                    </p>
                    <span className="block text-xs font-bold text-secondary font-body mt-1">
                      — Head Baker Atul Patel
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: Rating Strip & Tags list */}
              <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-primary/10 lg:pl-8">
                <div className="space-y-2">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-5xl font-extrabold text-primary">
                      4.9
                    </span>
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className="text-accent fill-accent"
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-primary-light/60 font-body">
                    Based on 500+ happy customer reviews on Google and social media.
                  </p>
                </div>

                {/* Pill Tags list */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {[
                    "Plain Cake",
                    "Croissant",
                    "Loaf Bread",
                    "Cookies",
                    "Pretzel",
                    "Fruit Pie",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-1.5 rounded-full border border-primary/20 text-xs font-body font-bold text-primary bg-white/50 hover:bg-white hover:border-accent transition-all duration-300 select-none"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CTA SECTION --- */}
      <section className="py-20">
        <div className="container-bakery">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0">
              <Image
                src="https://images.unsplash.com/photo-1488477181946-6428a0291777?w=1200&h=500&fit=crop"
                alt="Delicious cakes"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 to-accent/80" />
            </div>

            <div className="relative z-10 text-center py-16 px-6">
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to Order Your Dream Cake?
              </h2>
              <p className="text-white/80 font-body max-w-lg mx-auto mb-8 text-lg">
                Tell us what you&apos;re celebrating and we&apos;ll bake something magical
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/contact"
                  className="btn bg-white text-secondary hover:bg-white/90 text-base px-8 py-4 shadow-xl"
                >
                  Place an Enquiry
                  <ArrowRight size={18} />
                </Link>
                <a
                  href={siteConfig.socials.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn border-2 border-white text-white hover:bg-white/10 text-base px-8 py-4"
                >
                  WhatsApp Us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
