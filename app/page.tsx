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
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1486427944544-d2c246c4df14?w=1920&h=1080&fit=crop"
            alt="Fresh bakery display"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-dark/85 via-dark/60 to-dark/30" />
        </div>

        {/* Decorative floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          className="absolute top-[20%] right-[15%] w-20 h-20 rounded-full bg-accent/10 blur-xl hidden lg:block"
        />
        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{
            repeat: Infinity,
            duration: 5,
            ease: "easeInOut",
            delay: 1,
          }}
          className="absolute bottom-[30%] right-[25%] w-32 h-32 rounded-full bg-secondary/10 blur-2xl hidden lg:block"
        />

        <div className="container-bakery relative z-10 py-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 badge badge-accent mb-6 text-sm"
            >
              <Sparkles size={14} />
              Freshly Baked Daily
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-heading text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6"
            >
              Where Every
              <br />
              <span className="gradient-text">Bite is a </span>
              <br />
              Celebration
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-white/70 font-body max-w-lg mb-10 leading-relaxed"
            >
              From grand wedding tiers to playful birthday designs, we craft
              every cake with passion, premium ingredients, and an eye for
              detail. Taste the difference.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/cakes" className="btn btn-primary text-base px-8 py-4">
                Explore Our Cakes
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="btn btn-outline border-white/30 text-white hover:bg-white/10 hover:text-white text-base px-8 py-4"
              >
                Get in Touch
              </Link>
            </motion.div>

            {/* Stats strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex gap-8 mt-14 pt-8 border-t border-white/10"
            >
              {[
                { value: "5000+", label: "Cakes Delivered" },
                { value: "2000+", label: "Happy Customers" },
                { value: "6+", label: "Years of Love" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="font-heading text-2xl sm:text-3xl font-bold text-accent">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-white/50 font-body">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── CATEGORY CHIPS ─────────────────────────────────── */}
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

      {/* ─── FEATURED PRODUCTS ──────────────────────────────── */}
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

      {/* ─── STORY BANNER ───────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=1920&h=800&fit=crop"
            alt="Baker kneading dough"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/90" />
        </div>

        <div className="container-bakery relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="inline-flex items-center gap-2 text-accent font-body text-sm font-medium mb-4">
                <Heart size={14} className="fill-accent" />
                Our Story
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                Baked with Love,
                <br />
                Served with Pride
              </h2>
              <p className="text-white/60 font-body leading-relaxed mb-8">
                What started as a small family kitchen has grown into the most
                loved bakery in town. Every morning at 5 AM, our bakers begin
                crafting the day&apos;s fresh batch — using time-honoured recipes,
                the finest ingredients, and a whole lot of heart. We believe that
                great baking isn&apos;t just about taste; it&apos;s about creating moments
                worth celebrating.
              </p>

              <div className="grid grid-cols-3 gap-6">
                {[
                  { icon: Cake, label: "Handcrafted" },
                  { icon: Clock, label: "Fresh Daily" },
                  { icon: Heart, label: "Made with Love" },
                ].map((item) => (
                  <div key={item.label} className="text-center">
                    <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-2">
                      <item.icon size={22} className="text-accent" />
                    </div>
                    <span className="text-xs font-body text-white/60">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=750&fit=crop"
                  alt="Beautiful pastry display"
                  fill
                  className="object-cover"
                />
              </div>
              {/* Floating card */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <div>
                    <div className="font-heading text-lg font-bold text-primary">
                      #1 Rated
                    </div>
                    <div className="text-xs text-primary-light/60 font-body">
                      Local Bakery
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ─── WHY CHOOSE US ──────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="container-bakery">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <motion.h2
              custom={0}
              variants={fadeUp}
              className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3"
            >
              Why Choose Us
            </motion.h2>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-primary-light/60 font-body max-w-md mx-auto"
            >
              Here&apos;s what makes every bite from Atul Bakery special
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: "🧈",
                title: "Premium Ingredients",
                desc: "We source only the finest butter, flour, and chocolate from trusted suppliers.",
              },
              {
                icon: "🎨",
                title: "Custom Designs",
                desc: "Every cake is a canvas. Share your vision and we'll bring it to life.",
              },
              {
                icon: "🌱",
                title: "Eggless Options",
                desc: "Extensive eggless & vegan menu without compromising on taste or texture.",
              },
              {
                icon: "🚚",
                title: "Same Day Delivery",
                desc: "Order before 2 PM and get fresh delivery to your doorstep the same day.",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="group bg-background rounded-2xl p-7 hover:shadow-lg transition-all duration-300 border border-primary/5 hover:border-accent/20"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="font-heading text-xl font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-primary-light/60 font-body leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── RATING / TESTIMONIALS STRIP ────────────────────── */}
      <section className="py-20 bg-soft/20">
        <div className="container-bakery">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <motion.h2
              custom={0}
              variants={fadeUp}
              className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-3"
            >
              What Our Customers Say 💬
            </motion.h2>
            <motion.div
              custom={1}
              variants={fadeUp}
              className="flex items-center justify-center gap-2"
            >
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-accent fill-accent"
                  />
                ))}
              </div>
              <span className="text-primary-light font-body text-sm">
                4.9/5 from 500+ reviews
              </span>
            </motion.div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testimonials.slice(0, 3).map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex mb-3">
                  {[...Array(review.rating)].map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      className="text-accent fill-accent"
                    />
                  ))}
                </div>
                <p className="text-sm text-primary-light font-body leading-relaxed mb-5">
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <span className="font-heading font-bold text-accent text-sm">
                      {review.avatar}
                    </span>
                  </div>
                  <span className="font-body text-sm font-medium text-primary">
                    {review.name}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA SECTION ────────────────────────────────────── */}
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
