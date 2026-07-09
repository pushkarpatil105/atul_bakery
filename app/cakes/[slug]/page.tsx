"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  Share2,
  Phone,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";
import { getProductBySlug, products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { siteConfig } from "@/site.config";
import { notFound } from "next/navigation";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailContent product={product} />;
}

function ProductDetailContent({
  product,
}: {
  product: NonNullable<ReturnType<typeof getProductBySlug>>;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Get related products (same category, exclude current)
  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  // If not enough, fill from other categories
  const moreProducts =
    relatedProducts.length < 4
      ? products
          .filter((p) => p.id !== product.id && !relatedProducts.includes(p))
          .slice(0, 4 - relatedProducts.length)
      : [];

  const allRelated = [...relatedProducts, ...moreProducts];

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-primary/5">
        <div className="container-bakery py-4">
          <div className="flex items-center gap-2 text-sm font-body">
            <Link
              href="/"
              className="text-primary-light/50 hover:text-accent transition-colors"
            >
              Home
            </Link>
            <span className="text-primary-light/30">/</span>
            <Link
              href="/cakes"
              className="text-primary-light/50 hover:text-accent transition-colors"
            >
              Cakes
            </Link>
            <span className="text-primary-light/30">/</span>
            <span className="text-primary truncate">{product.title}</span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-10">
        <div className="container-bakery">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Image Gallery */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              {/* Main Image */}
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-soft-light mb-4 group">
                <Image
                  src={product.images[selectedImage]}
                  alt={product.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />

                {/* Image navigation arrows */}
                {product.images.length > 1 && (
                  <>
                    <button
                      onClick={() =>
                        setSelectedImage((prev) =>
                          prev === 0 ? product.images.length - 1 : prev - 1
                        )
                      }
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow-lg hover:bg-white transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={20} className="text-primary" />
                    </button>
                    <button
                      onClick={() =>
                        setSelectedImage((prev) =>
                          prev === product.images.length - 1 ? 0 : prev + 1
                        )
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center shadow-lg hover:bg-white transition-colors opacity-0 group-hover:opacity-100 cursor-pointer"
                      aria-label="Next image"
                    >
                      <ChevronRight size={20} className="text-primary" />
                    </button>
                  </>
                )}

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="badge badge-accent">{product.category}</span>
                  {product.featured && (
                    <span className="badge badge-secondary">⭐ Featured</span>
                  )}
                </div>
              </div>

              {/* Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedImage(i)}
                      className={`relative w-20 h-20 rounded-xl overflow-hidden cursor-pointer transition-all duration-200 ${
                        selectedImage === i
                          ? "ring-2 ring-accent ring-offset-2"
                          : "opacity-60 hover:opacity-100"
                      }`}
                    >
                      <Image
                        src={img}
                        alt={`${product.title} view ${i + 1}`}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-sm font-body text-accent font-medium">
                    {product.category}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsWishlisted(!isWishlisted)}
                    className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                      isWishlisted
                        ? "bg-red-50 border-red-200 text-red-500"
                        : "border-primary/10 text-primary-light hover:border-accent/30 hover:text-accent"
                    }`}
                    aria-label="Add to wishlist"
                  >
                    <Heart
                      size={18}
                      className={isWishlisted ? "fill-red-500" : ""}
                    />
                  </button>
                  <button
                    className="p-2.5 rounded-full border border-primary/10 text-primary-light hover:border-accent/30 hover:text-accent transition-all cursor-pointer"
                    aria-label="Share product"
                  >
                    <Share2 size={18} />
                  </button>
                </div>
              </div>

              <h1 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-4 leading-tight">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-3 mb-6">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-accent fill-accent"
                    />
                  ))}
                </div>
                <span className="text-sm text-primary-light/50 font-body">
                  (4.8 • 24 reviews)
                </span>
              </div>

              {/* Price */}
              <div className="bg-background rounded-2xl p-6 mb-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-heading text-4xl font-bold text-secondary">
                    ₹{product.price.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-primary-light/50 font-body line-through">
                    ₹
                    {Math.round(product.price * 1.15).toLocaleString("en-IN")}
                  </span>
                  <span className="badge badge-soft text-xs">Save 15%</span>
                </div>
                <p className="text-xs text-primary-light/50 font-body mt-2">
                  Inclusive of all taxes
                </p>
              </div>

              {/* Product Meta */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="bg-white rounded-xl p-4 border border-primary/5">
                  <span className="text-xs text-primary-light/50 font-body block mb-1">
                    Weight
                  </span>
                  <span className="font-heading font-bold text-primary">
                    {product.weight}
                  </span>
                </div>
                <div className="bg-white rounded-xl p-4 border border-primary/5">
                  <span className="text-xs text-primary-light/50 font-body block mb-1">
                    Flavour
                  </span>
                  <span className="font-heading font-bold text-primary">
                    {product.flavour}
                  </span>
                </div>
              </div>

              {/* Dietary Tags */}
              {product.dietary.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {product.dietary.map((tag) => (
                    <span key={tag} className="badge badge-soft">
                      ✓ {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="mb-8">
                <h3 className="font-heading text-lg font-bold text-primary mb-3">
                  Description
                </h3>
                <p className="text-primary-light/70 font-body leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <a
                  href={`${siteConfig.socials.whatsapp}?text=Hi! I'm interested in ordering "${product.title}" (₹${product.price}). Can you help me?`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 text-base py-4"
                >
                  <ShoppingBag size={18} />
                  Enquire on WhatsApp
                </a>
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="btn btn-outline flex-1 text-base py-4"
                >
                  <Phone size={18} />
                  Call to Order
                </a>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-3 pt-6 border-t border-primary/5">
                {[
                  { emoji: "🚚", label: "Same Day Delivery" },
                  { emoji: "✨", label: "100% Fresh" },
                  { emoji: "💯", label: "Best Quality" },
                ].map((badge) => (
                  <div
                    key={badge.label}
                    className="text-center py-3 bg-background rounded-xl"
                  >
                    <div className="text-xl mb-1">{badge.emoji}</div>
                    <span className="text-[10px] font-body text-primary-light/60">
                      {badge.label}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {allRelated.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container-bakery">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary mb-8">
              You May Also Like 💝
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {allRelated.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Back to catalog */}
      <div className="container-bakery pb-10">
        <Link
          href="/cakes"
          className="inline-flex items-center gap-2 text-accent font-medium font-body hover:gap-3 transition-all"
        >
          <ArrowLeft size={16} />
          Back to All Cakes
        </Link>
      </div>
    </div>
  );
}
