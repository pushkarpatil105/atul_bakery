"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, Users, Award, Clock, ArrowRight } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6 },
  }),
};

const milestones = [
  {
    year: "2018",
    title: "The Beginning",
    desc: "Started as a small home kitchen with a passion for baking and a dream to spread sweetness.",
  },
  {
    year: "2019",
    title: "First Shop",
    desc: "Opened our first retail store on MG Road, bringing our creations closer to the community.",
  },
  {
    year: "2021",
    title: "1000+ Orders",
    desc: "Crossed 1000 cake orders! Your love and trust kept us going through challenging times.",
  },
  {
    year: "2023",
    title: "Award Winning",
    desc: "Recognized as the Best Local Bakery by Gujarat Food Awards for our eggless innovations.",
  },
  {
    year: "2024",
    title: "Going Digital",
    desc: "Launched our online presence to serve customers beyond our city and make ordering effortless.",
  },
];

const team = [
  {
    name: "Atul Patel",
    role: "Founder & Head Baker",
    image:
      "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=400&h=400&fit=crop",
    desc: "With 15+ years of baking experience, Atul brings traditional recipes to life with a modern twist.",
  },
  {
    name: "Meera Patel",
    role: "Creative Director",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop",
    desc: "Meera designs every cake as a work of art. Her fondant flowers and sugar sculptures are legendary.",
  },
  {
    name: "Rajesh Kumar",
    role: "Master Baker",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
    desc: "Our bread and pastry expert. Rajesh's sourdough has its own fan following in the city.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556217477-d325251ece38?w=1920&h=600&fit=crop"
            alt="Bakery kitchen"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-primary/85" />
        </div>
        <div className="container-bakery relative z-10 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 badge badge-accent mb-6 text-sm"
          >
            <Heart size={14} className="fill-white" />
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-4"
          >
            About {" "}
            <span className="gradient-text">Atul Bakery</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/60 font-body text-lg max-w-2xl mx-auto"
          >
            A family-run bakery built on the belief that every celebration
            deserves something freshly baked with love
          </motion.p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container-bakery">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-6">
                From a Home Kitchen
                <br />
                to Your <span className="text-accent">Heart</span>
              </h2>
              <p className="text-primary-light/70 font-body leading-relaxed mb-6">
                It all started with a simple chocolate cake baked for a
                neighbour&apos;s birthday. The reaction was so heartwarming that it
                sparked a journey. What began as weekend baking experiments in
                our home kitchen has grown into the most loved bakery in Anand.
              </p>
              <p className="text-primary-light/70 font-body leading-relaxed mb-6">
                Today, we serve hundreds of happy customers every week — but our
                philosophy remains the same: use the finest ingredients, bake
                everything fresh, and pour love into every creation. We never
                compromise on quality, and we never will.
              </p>
              <p className="text-primary-light/70 font-body leading-relaxed">
                Whether it&apos;s a 5-tier wedding masterpiece or a simple loaf of
                sourdough, every item that leaves our kitchen carries the same
                care and pride. That&apos;s the Atul Bakery promise.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=600&h=750&fit=crop"
                  alt="Fresh pastries display"
                  fill
                  className="object-cover"
                />
              </div>
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4 }}
                className="absolute -bottom-6 -right-6 bg-white rounded-2xl p-5 shadow-xl hidden sm:block"
              >
                <div className="text-center">
                  <div className="font-heading text-3xl font-bold text-accent">
                    6+
                  </div>
                  <div className="text-xs text-primary-light/60 font-body">
                    Years of Baking
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container-bakery">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Award,
                value: "5000+",
                label: "Cakes Delivered",
                color: "bg-accent/10 text-accent",
              },
              {
                icon: Users,
                value: "2000+",
                label: "Happy Families",
                color: "bg-secondary/10 text-secondary",
              },
              {
                icon: Heart,
                value: "15+",
                label: "Flavour Options",
                color: "bg-soft text-primary",
              },
              {
                icon: Clock,
                value: "5 AM",
                label: "We Start Baking",
                color: "bg-accent/10 text-accent",
              },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center p-8 bg-background rounded-2xl"
              >
                <div
                  className={`w-14 h-14 rounded-full ${stat.color} flex items-center justify-center mx-auto mb-4`}
                >
                  <stat.icon size={24} />
                </div>
                <div className="font-heading text-3xl font-bold text-primary mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-primary-light/60 font-body">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20">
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
              Our Journey 🛤️
            </motion.h2>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-primary-light/60 font-body max-w-md mx-auto"
            >
              Key milestones that shaped who we are today
            </motion.p>
          </motion.div>

          <div className="max-w-2xl mx-auto">
            {milestones.map((milestone, i) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-6 mb-10 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center flex-shrink-0">
                    <span className="font-heading text-sm font-bold text-white">
                      {milestone.year}
                    </span>
                  </div>
                  {i < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-accent/20 mt-2" />
                  )}
                </div>
                <div className="pb-10">
                  <h3 className="font-heading text-xl font-bold text-primary mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-primary-light/60 font-body text-sm leading-relaxed">
                    {milestone.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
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
              Meet Our Team 👨‍🍳
            </motion.h2>
            <motion.p
              custom={1}
              variants={fadeUp}
              className="text-primary-light/60 font-body max-w-md mx-auto"
            >
              The passionate people behind every delicious creation
            </motion.p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="group text-center"
              >
                <div className="relative w-48 h-48 rounded-full overflow-hidden mx-auto mb-6 shadow-xl ring-4 ring-background group-hover:ring-accent/20 transition-all duration-300">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    sizes="192px"
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-1">
                  {member.name}
                </h3>
                <span className="text-sm text-accent font-medium font-body">
                  {member.role}
                </span>
                <p className="text-sm text-primary-light/60 font-body mt-3 max-w-xs mx-auto leading-relaxed">
                  {member.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-bakery text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-primary rounded-3xl py-16 px-6"
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Taste the Difference?
            </h2>
            <p className="text-white/60 font-body max-w-lg mx-auto mb-8">
              Browse our collection or get in touch for a custom order
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/cakes" className="btn btn-primary text-base px-8 py-4">
                Browse Cakes
                <ArrowRight size={18} />
              </Link>
              <Link
                href="/contact"
                className="btn border-2 border-white/30 text-white hover:bg-white/10 text-base px-8 py-4"
              >
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
