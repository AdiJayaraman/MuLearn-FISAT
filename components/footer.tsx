"use client"

import { motion } from "framer-motion"
import { Github, Twitter, Linkedin, Instagram } from "lucide-react"

const socials = [
  { label: "GitHub", href: "https://github.com", icon: <Github size={18} /> },
  { label: "Twitter", href: "https://twitter.com", icon: <Twitter size={18} /> },
  { label: "LinkedIn", href: "https://linkedin.com", icon: <Linkedin size={18} /> },
  { label: "Instagram", href: "https://instagram.com", icon: <Instagram size={18} /> },
]

export function Footer() {
  return (
    <footer className="relative border-t border-[rgba(255,255,255,0.06)] px-4 py-12">
      {/* Top glow line */}
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[1px] w-[50%] -translate-x-1/2"
        style={{
          background: "linear-gradient(90deg, transparent, rgba(138,43,226,0.2), rgba(0,191,255,0.2), transparent)",
        }}
      />
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <motion.div
          className="flex items-center gap-2"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#8a2be2] to-[#00bfff]"
            whileHover={{ rotate: 360, scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-bold text-[#fafafa]">{"µ"}</span>
          </motion.div>
          <span className="text-sm text-muted-foreground">
            {"© 2026 µLearn FISAT. All rights reserved."}
          </span>
        </motion.div>
        <motion.div
          className="flex items-center gap-4"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {socials.map((s, i) => (
            <motion.a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] text-muted-foreground transition-all duration-200 hover:border-[rgba(138,43,226,0.3)] hover:text-foreground"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              whileHover={{
                scale: 1.15,
                y: -2,
                boxShadow: "0 4px 15px rgba(138,43,226,0.2)",
              }}
              whileTap={{ scale: 0.9 }}
            >
              {s.icon}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </footer>
  )
}
