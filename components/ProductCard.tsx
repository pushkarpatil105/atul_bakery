"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import type { Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
    >
      <Link href={`/cakes/${product.slug}`} className="block group">
        <motion.div
          whileHover={{ y: -6 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-400 card-glow"
        >
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-soft-light">
            <Image
              src={product.images[0]}
              alt={product.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
            />
            {/* Category badge */}
            <div className="absolute top-3 left-3">
              <span className="badge badge-accent text-[11px]">
                {product.category}
              </span>
            </div>
            {/* Featured badge */}
            {product.featured && (
              <div className="absolute top-3 right-3">
                <span className="badge badge-secondary text-[11px]">
                  ⭐ Featured
                </span>
              </div>
            )}
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="font-heading text-lg font-bold text-primary leading-tight mb-1 group-hover:text-accent transition-colors duration-200">
              {product.title}
            </h3>

            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-primary-light/60 font-body">
                {product.weight}
              </span>
              <span className="w-1 h-1 rounded-full bg-primary-light/30" />
              <span className="text-xs text-primary-light/60 font-body">
                {product.flavour}
              </span>
            </div>

            {/* Dietary tags */}
            {product.dietary.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {product.dietary.map((tag) => (
                  <span key={tag} className="badge badge-soft text-[10px]">
                    {tag}
                  </span>
                ))}
              </div>
            )}

            {/* Price */}
            <div className="flex items-center justify-between pt-2 border-t border-primary/5">
              <span className="font-heading text-xl font-bold text-secondary">
                ₹{product.price.toLocaleString("en-IN")}
              </span>
              <span className="text-xs font-medium text-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-body">
                View Details →
              </span>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
