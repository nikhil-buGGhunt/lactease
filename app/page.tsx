"use client"

import { motion } from "framer-motion"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f6f2] text-gray-900 overflow-x-hidden">

      {/* Background Blurs */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-blue-200 opacity-30 blur-3xl rounded-full"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-emerald-200 opacity-30 blur-3xl rounded-full"></div>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-white/40 border-b border-white/20 flex items-center justify-between px-8 py-6">

        <h1 className="text-3xl font-bold tracking-tight">
          LactEase
        </h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#">Products</a>
          <a href="#">Benefits</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>

      </nav>

      {/* Hero Section */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-24 z-10">

        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-white/60 backdrop-blur-xl px-6 py-2 rounded-full text-sm shadow-lg"
        >
          Premium Lactose-Free Nutrition
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mt-8 text-6xl md:text-8xl font-bold leading-tight tracking-tight"
        >
          Milk,
          <br />
          Reimagined.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8 max-w-2xl text-lg md:text-xl text-gray-600 leading-relaxed"
        >
          High protein milk crafted for athletes, creators, and modern lifestyles.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex gap-4 mt-10"
        >

          <button className="rounded-full bg-black text-white px-8 py-4 text-sm hover:scale-105 transition duration-300 shadow-2xl">
            Explore Products
          </button>

          <button className="rounded-full border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition duration-300">
            Learn More
          </button>

        </motion.div>

        {/* Floating Image */}
        <motion.img
          animate={{ y: [0, -15, 0] }}
          transition={{
            repeat: Infinity,
            duration: 4,
          }}
          src="https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1200&auto=format&fit=crop"
          alt="Milk"
          className="mt-20 w-[320px] md:w-[420px] rounded-[40px] shadow-2xl object-cover"
        />

      </section>

      {/* Stats */}
      <section className="relative grid grid-cols-2 md:grid-cols-4 gap-6 px-8 pb-20 z-10">

        {[
          ["30g", "Protein"],
          ["0%", "Lactose"],
          ["100%", "Premium Quality"],
          ["24/7", "Fresh Delivery"],
        ].map((item, index) => (

          <motion.div
            key={index}
            whileHover={{ y: -10 }}
            className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl"
          >
            <h2 className="text-4xl font-bold">
              {item[0]}
            </h2>

            <p className="mt-2 text-gray-600">
              {item[1]}
            </p>
          </motion.div>

        ))}

      </section>

      {/* Product Section */}
      <section className="relative px-8 pb-24 z-10">

        <h2 className="text-5xl font-bold text-center mb-16">
          Our Products
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {[
            {
              title: "High Protein Milk",
              desc: "Designed for active lifestyles."
            },
            {
              title: "Lactose-Free Milk",
              desc: "Smooth digestion with rich taste."
            },
            {
              title: "Almond & Oat Milk",
              desc: "Premium plant-based nutrition."
            },
          ].map((product, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -12 }}
              className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl"
            >

              <img
                src="https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=1200&auto=format&fit=crop"
                alt="Milk"
                className="rounded-2xl mb-6 h-[220px] w-full object-cover"
              />

              <h3 className="text-2xl font-bold">
                {product.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {product.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* Testimonials */}
      <section className="px-8 pb-32">

        <h2 className="text-5xl font-bold text-center mb-16">
          Loved By Modern Consumers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
            <p className="text-gray-700 leading-relaxed">
              “Finally a lactose-free milk that actually tastes premium.”
            </p>

            <h4 className="mt-6 font-bold">
              — Fitness Enthusiast
            </h4>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
            <p className="text-gray-700 leading-relaxed">
              “The branding and experience feel futuristic.”
            </p>

            <h4 className="mt-6 font-bold">
              — Startup Founder
            </h4>
          </div>

          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl">
            <p className="text-gray-700 leading-relaxed">
              “Perfect for high protein diets and smooth digestion.”
            </p>

            <h4 className="mt-6 font-bold">
              — Athlete
            </h4>
          </div>

        </div>

      </section>

      {/* Footer */}
      <footer className="border-t border-black/10 px-8 py-10 flex flex-col md:flex-row items-center justify-between">

        <h2 className="text-2xl font-bold">
          LactEase
        </h2>

        <p className="text-gray-600 mt-4 md:mt-0">
          Premium Nutrition for Modern Lifestyles.
        </p>

      </footer>

    </main>
  )
}