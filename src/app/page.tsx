"use client";

import React from "react";
import Link from "next/link";
import { Coffee, Video, Users, DollarSign, ArrowRight, Zap, Shield, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

const features = [
  {
    title: "Premium Studios",
    description: "Access our state-of-the-art podcast and video studios with high-end equipment.",
    icon: Video,
  },
  {
    title: "Brand Deals",
    description: "Get matched with top brands looking for your unique audience and style.",
    icon: DollarSign,
  },
  {
    title: "Collaborations",
    description: "Network and collaborate with other creators to boost your reach together.",
    icon: Users,
  },
];

const plans = [
  {
    name: "Starter",
    price: "₹3,999",
    period: "/mo",
    features: ["8 Studio Hours", "Editing Access", "Ideal for Beginners"],
    popular: false,
  },
  {
    name: "Pro",
    price: "₹7,999",
    period: "/mo",
    features: ["20 Studio Hours", "Audio Mixing", "Brand-Ready Reviews"],
    popular: true,
  },
  {
    name: "Elite",
    price: "₹14,999",
    period: "/mo",
    features: ["Unlimited Access", "Dedicated Editing Setup", "Priority Brand Pitching"],
    popular: false,
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-bg text-white overflow-hidden relative">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-brand-purple/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-brand-pink/20 blur-[120px]" />
        <div className="absolute top-[40%] right-[20%] w-[20%] h-[20%] rounded-full bg-brand-blue/20 blur-[100px]" />
      </div>

      {/* Header */}
      <header className="container mx-auto px-6 py-6 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <Coffee className="w-8 h-8 text-brand-purple" />
          <span className="text-2xl font-heading font-bold text-gradient tracking-tight">Creators Café</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary">Get Started</Button>
          </Link>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="container mx-auto px-6 pt-32 pb-24 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-dark-border bg-dark-surface-hover/50 text-sm mb-6">
              <Sparkles className="w-4 h-4 text-brand-pink" />
              <span>The #1 hub for modern creators</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-heading font-extrabold tracking-tighter mb-6">
              Create. Collaborate. <br />
              <span className="text-gradient">Monetize.</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              The all-in-one platform providing physical studios, brand deals, and a thriving community for ambitious creators and forward-thinking brands.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="w-full sm:w-auto h-14 text-lg px-8 gap-2">
                  Start Creating <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg" className="w-full sm:w-auto h-14 text-lg px-8">
                  Explore Studios
                </Button>
              </Link>
            </div>
          </motion.div>
        </section>

        {/* Features Section */}
        <section id="features" className="container mx-auto px-6 py-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Everything you need under one roof</h2>
            <p className="text-gray-400">Manage your entire creator business from our platform.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 text-center sm:text-left">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-panel p-8 rounded-2xl"
              >
                <div className="w-12 h-12 bg-dark-surface-hover rounded-xl flex items-center justify-center mb-6 border border-dark-border text-brand-purple mx-auto sm:mx-0">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Pricing Section */}
        <section className="container mx-auto px-6 py-24 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4">Membership Plans</h2>
            <p className="text-gray-400">Choose the perfect tier for your creative journey.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className={`glass-panel p-8 rounded-3xl relative flex flex-col ${
                  plan.popular ? "border-brand-purple shadow-lg shadow-brand-purple/20 md:-translate-y-4" : ""
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-purple text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-300 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-heading font-bold">{plan.price}</span>
                    <span className="text-gray-500">{plan.period}</span>
                  </div>
                </div>
                
                <ul className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-3 text-gray-300">
                      <Zap className="w-4 h-4 text-brand-pink shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/login" className="block w-full mt-auto">
                  <Button variant={plan.popular ? "primary" : "outline"} className="w-full">
                    Get Started
                  </Button>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-dark-border py-12 mt-12 bg-dark-bg/80 relative z-10">
        <div className="container mx-auto px-6 text-center text-gray-500">
          <p>© {new Date().getFullYear()} Creators Café. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
