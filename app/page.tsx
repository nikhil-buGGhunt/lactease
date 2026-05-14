"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Moon, Sun, Menu, X } from "lucide-react"

function AISection({ darkMode }: { darkMode: boolean }) {

  const [prompt, setPrompt] = useState("")
  const [loading, setLoading] = useState(false)
  const [reply, setReply] = useState("")

  async function generateReply() {

    if (!prompt) return

    setLoading(true)

    try {

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      })

      const data = await res.json()

      setReply(data.reply)

    } catch (error) {

      setReply("Something went wrong.")

    }

    setLoading(false)
  }

  return (

    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`max-w-5xl mx-auto rounded-[40px] p-10 shadow-2xl backdrop-blur-2xl border ${
        darkMode
          ? "bg-white/10 border-white/10"
          : "bg-white/60 border-black/10"
      }`}
    >

      <h2 className="text-5xl font-black text-center">
        AI Nutrition Assistant
      </h2>

      <p className={`text-center mt-6 text-lg ${
        darkMode
          ? "text-gray-300"
          : "text-gray-600"
      }`}>
        Ask anything about protein, lactose-free diets, fitness, or nutrition.
      </p>

      <div className="mt-10 flex flex-col md:flex-row gap-4">

        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Best protein milk for gym?"
          className={`flex-1 rounded-2xl px-6 py-5 outline-none ${
            darkMode
              ? "bg-black/20 text-white"
              : "bg-white text-black"
          }`}
        />

        <button
          onClick={generateReply}
          className="rounded-2xl bg-gradient-to-r from-[#e7e5e4] to-[#a8a29e] text-black px-8 py-5 font-semibold hover:scale-105 transition"
        >

          {loading ? "Thinking..." : "Ask AI"}

        </button>

      </div>

      {reply && (

        <div className={`mt-8 rounded-3xl p-6 whitespace-pre-wrap ${
          darkMode
            ? "bg-black/20"
            : "bg-white"
        }`}>

          {reply}

        </div>

      )}

    </motion.div>

  )
}

export default function Home() {

  const [darkMode, setDarkMode] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  return (

    <main
      className={`min-h-screen overflow-x-hidden transition-all duration-500 relative ${
        darkMode
          ? "bg-[#0a0a0a] text-white"
          : "bg-[#f5f5f4] text-black"
      }`}
    >

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-[#d6d3d1] opacity-20 blur-3xl rounded-full animate-pulse"></div>

      <div className="absolute bottom-[-200px] right-[-100px] w-[600px] h-[600px] bg-[#78716c] opacity-20 blur-3xl rounded-full animate-pulse"></div>

      {/* Noise Texture */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/asfalt-dark.png')]"></div>

      {/* Navbar */}
      <nav
        className={`sticky top-0 z-50 backdrop-blur-2xl border-b flex items-center justify-between px-6 md:px-10 py-6 ${
          darkMode
            ? "bg-black/20 border-white/10"
            : "bg-white/40 border-black/10"
        }`}
      >

        <h1 className="text-3xl font-black tracking-tight">
          LactEase
        </h1>

        <div className="hidden md:flex gap-8 text-sm font-medium">

          <a href="#" className="hover:opacity-70 transition">
            Products
          </a>

          <a href="#" className="hover:opacity-70 transition">
            Benefits
          </a>

          <a href="#" className="hover:opacity-70 transition">
            About
          </a>

          <a href="#" className="hover:opacity-70 transition">
            Contact
          </a>

        </div>

        <div className="flex items-center gap-4">

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-3 rounded-full border border-white/10 bg-white/10 hover:scale-110 transition"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

        </div>

      </nav>

      {/* Mobile Menu */}
      {menuOpen && (

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`md:hidden px-8 py-8 flex flex-col gap-6 backdrop-blur-2xl ${
            darkMode
              ? "bg-black/40"
              : "bg-white/70"
          }`}
        >

          <a href="#">Products</a>
          <a href="#">Benefits</a>
          <a href="#">About</a>
          <a href="#">Contact</a>

        </motion.div>

      )}

      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 py-32 overflow-hidden">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-10"
        >
          <source
            src="https://cdn.coverr.co/videos/coverr-pouring-milk-1560089466244?download=1080p"
            type="video/mp4"
          />
        </video>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className={`relative px-6 py-2 rounded-full text-sm border backdrop-blur-xl ${
            darkMode
              ? "bg-white/10 border-white/10"
              : "bg-white/60 border-black/10"
          }`}
        >
          Premium AI Powered Nutrition
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative mt-10 text-7xl md:text-9xl font-black leading-none tracking-tight"
        >

          <span className="bg-gradient-to-r from-[#e7e5e4] to-[#a8a29e] bg-clip-text text-transparent">
            The Future
          </span>

          <br />

          Of Milk.

        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className={`relative mt-8 max-w-3xl text-lg md:text-2xl leading-relaxed ${
            darkMode
              ? "text-gray-300"
              : "text-gray-700"
          }`}
        >
          Premium lactose-free, high-protein milk crafted for modern lifestyles.
        </motion.p>

        <div className="relative flex flex-col md:flex-row gap-4 mt-12">

          <button className="rounded-full bg-gradient-to-r from-[#e7e5e4] to-[#a8a29e] text-black px-10 py-5 font-semibold hover:scale-105 transition duration-300 shadow-2xl">
            Shop Now
          </button>

          <button className="rounded-full border border-white/20 px-10 py-5 hover:bg-white hover:text-black transition duration-300">
            Explore AI
          </button>

        </div>

      </section>

      {/* AI Assistant */}
      <section className="px-8 pb-32">

        <AISection darkMode={darkMode} />

      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-10 flex flex-col md:flex-row items-center justify-between">

        <h2 className="text-2xl font-black">
          LactEase
        </h2>

        <p className="text-gray-400 mt-4 md:mt-0">
          Premium Nutrition For Modern Lifestyles.
        </p>

      </footer>

    </main>

  )
}