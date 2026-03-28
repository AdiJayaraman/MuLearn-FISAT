"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { ArrowRight } from "lucide-react"

export function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="contact" ref={ref} className="relative px-4 py-24 sm:py-32">
      {/* Section divider glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-[1px] -translate-x-1/2"
        initial={{ width: 0 }}
        animate={isInView ? { width: "60%" } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(0,191,255,0.3), rgba(138,43,226,0.3), transparent)",
        }}
      />

      {/* Animated background radial */}
      <motion.div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <div
          className="h-[400px] w-[600px] rounded-full blur-[150px]"
          style={{
            background: "radial-gradient(ellipse, rgba(138,43,226,0.15), rgba(0,191,255,0.08), transparent 70%)",
          }}
        />
      </motion.div>

      <div className="relative mx-auto max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.span
            className="mb-4 inline-block text-xs font-medium tracking-widest text-[#00bfff] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.05em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Get Started
          </motion.span>

          <motion.h2
            className="mb-4 text-3xl font-bold tracking-tighter text-foreground sm:text-5xl"
            initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
            animate={isInView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            Ready to Build the Future?
          </motion.h2>

          <motion.p
            className="mx-auto mb-10 max-w-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.5 }}
          >
            {"Join µLearn FISAT and become part of a community that's shaping the "}
            next generation of tech innovators. No prerequisites, just passion.
          </motion.p>

          <motion.div
            className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.7 }}
          >
            {/* Primary CTA with conic spinning border */}
            <motion.a
              href="https://mulearn.org"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-xl p-[2px]"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              <div className="conic-border absolute inset-0 rounded-xl opacity-80 transition-opacity duration-200 group-hover:opacity-100" />
              <div className="relative flex items-center gap-2 rounded-[10px] bg-[#030303] px-8 py-4 text-base font-medium text-[#fafafa] transition-shadow duration-200 group-hover:shadow-[0_0_30px_rgba(138,43,226,0.6)]">
                Join Chapter
                <motion.div
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <ArrowRight size={18} />
                </motion.div>
              </div>
            </motion.a>
            <motion.a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-8 py-4 text-base font-medium text-muted-foreground transition-all duration-200 hover:bg-[rgba(255,255,255,0.08)] hover:text-foreground"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              View GitHub
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
