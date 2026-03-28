"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion"
import { Menu, X } from "lucide-react"

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Stats", href: "#stats" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { scrollY } = useScroll()
  const bgOpacity = useTransform(scrollY, [0, 100], [0.03, 0.08])
  const borderOpacity = useTransform(scrollY, [0, 100], [0.08, 0.15])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="mt-4 flex items-center justify-between rounded-2xl px-6 py-3 backdrop-blur-xl"
          style={{
            backgroundColor: useTransform(bgOpacity, (v) => `rgba(255,255,255,${v})`),
            borderWidth: 1,
            borderStyle: "solid",
            borderColor: useTransform(borderOpacity, (v) => `rgba(255,255,255,${v})`),
          }}
        >
          <a href="#" className="flex items-center gap-2">
            <motion.div
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#8a2be2] to-[#00bfff]"
              whileHover={{ rotate: 360, scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              <span className="text-sm font-bold text-[#fafafa]">{"µ"}</span>
            </motion.div>
            <span className="text-lg font-bold tracking-tight text-foreground">
              {"µLearn"}
              <span className="ml-1 text-muted-foreground">FISAT</span>
            </span>
          </a>

          {/* Desktop nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link, i) => (
              <motion.a
                key={link.label}
                href={link.href}
                className="relative text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                whileHover={{ y: -1 }}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.05 }}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-1 left-0 h-[1px] bg-gradient-to-r from-[#8a2be2] to-[#00bfff]"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.2 }}
                />
              </motion.a>
            ))}
            <motion.a
              href="#contact"
              className="group relative rounded-lg p-[1px] overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#8a2be2] to-[#00bfff]" />
              <div className="relative rounded-[7px] bg-gradient-to-r from-[#8a2be2] to-[#00bfff] px-4 py-2 text-sm font-medium text-[#fafafa] transition-shadow duration-200 group-hover:shadow-[0_0_20px_rgba(138,43,226,0.4)]">
                Join Chapter
              </div>
            </motion.a>
          </div>

          {/* Mobile menu toggle */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="text-foreground md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            whileTap={{ scale: 0.9 }}
          >
            <AnimatePresence mode="wait">
              {isOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <X size={24} />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Menu size={24} />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -10 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="mx-4 mt-2 overflow-hidden md:hidden"
          >
            <div className="rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(10,10,10,0.95)] p-6 backdrop-blur-xl">
              <div className="flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: -30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08, duration: 0.3 }}
                    className="text-lg text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.3 }}
                  className="mt-2 rounded-lg bg-gradient-to-r from-[#8a2be2] to-[#00bfff] px-4 py-3 text-center text-sm font-medium text-[#fafafa]"
                >
                  Join Chapter
                </motion.a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
