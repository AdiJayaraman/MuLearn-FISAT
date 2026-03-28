"use client"

import { useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useMotionValue, useSpring, animate } from "framer-motion"

const headline = "Empowering Tech Innovators of FISAT"

function FloatingOrb({ delay, size, color, x, y }: { delay: number; size: number; color: string; x: string; y: string }) {
  return (
    <motion.div
      className="absolute rounded-full"
      style={{
        width: size,
        height: size,
        left: x,
        top: y,
        background: `radial-gradient(circle, ${color}, transparent 70%)`,
        filter: "blur(1px)",
      }}
      animate={{
        y: [0, -30, 0, 20, 0],
        x: [0, 15, -15, 10, 0],
        scale: [1, 1.2, 0.9, 1.1, 1],
        opacity: [0.6, 1, 0.5, 0.8, 0.6],
      }}
      transition={{
        duration: 8 + delay * 2,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  )
}

function OrbitingRings() {
  const { scrollY } = useScroll()
  const rotate = useTransform(scrollY, [0, 1000], [0, 360])

  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      {[280, 380, 500, 640].map((size, i) => (
        <motion.div
          key={i}
          style={{
            rotate,
            width: size,
            height: size,
          }}
          className="absolute rounded-full border opacity-20"
          initial={{ opacity: 0, scale: 0.5, rotate: i * 45 }}
          animate={{
            opacity: [0.05, 0.2, 0.05],
            scale: 1,
            borderColor: [
              "rgba(138,43,226,0.2)",
              "rgba(0,191,255,0.2)",
              "rgba(138,43,226,0.2)",
            ],
          }}
          transition={{
            opacity: { duration: 4, repeat: Infinity, delay: i * 0.5 },
            scale: { duration: 1.5, delay: i * 0.2, ease: [0.22, 1, 0.36, 1] },
            borderColor: { duration: 6, repeat: Infinity, delay: i * 0.3 },
          }}
        >
          <motion.div
            className="absolute h-2.5 w-2.5 rounded-full bg-[#8a2be2]"
            style={{
              top: "50%",
              left: 0,
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 12px rgba(138,43,226,0.8)",
            }}
            animate={{
              scale: [1, 1.5, 1],
              boxShadow: [
                "0 0 12px rgba(138,43,226,0.8)",
                "0 0 24px rgba(138,43,226,1)",
                "0 0 12px rgba(138,43,226,0.8)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
          />
          <motion.div
            className="absolute h-2 w-2 rounded-full bg-[#00bfff]"
            style={{
              top: 0,
              left: "50%",
              transform: "translate(-50%, -50%)",
              boxShadow: "0 0 12px rgba(0,191,255,0.8)",
            }}
            animate={{
              scale: [1, 1.4, 1],
              boxShadow: [
                "0 0 12px rgba(0,191,255,0.8)",
                "0 0 20px rgba(0,191,255,1)",
                "0 0 12px rgba(0,191,255,0.8)",
              ],
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.4 }}
          />
        </motion.div>
      ))}
      {/* Central glow pulsing */}
      <motion.div
        className="absolute h-32 w-32 rounded-full"
        style={{
          background: "radial-gradient(circle, rgba(138,43,226,0.25) 0%, transparent 70%)",
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  )
}

function SpotlightEffect() {
  const containerRef = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const spotlight = spotlightRef.current
    if (!container || !spotlight) return

    const handleMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      spotlight.style.background = `radial-gradient(600px circle at ${x}px ${y}px, rgba(138,43,226,0.06), transparent 50%)`
    }

    container.addEventListener("mousemove", handleMove)
    return () => container.removeEventListener("mousemove", handleMove)
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0">
      <div ref={spotlightRef} className="absolute inset-0 transition-all duration-300" />
    </div>
  )
}

function AnimatedBadge() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="mb-6 inline-flex items-center gap-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-4 py-1.5"
    >
      <motion.span
        className="h-1.5 w-1.5 rounded-full bg-[#8a2be2]"
        animate={{
          boxShadow: [
            "0 0 8px rgba(138,43,226,0.8)",
            "0 0 16px rgba(138,43,226,1)",
            "0 0 8px rgba(138,43,226,0.8)",
          ],
          scale: [1, 1.3, 1],
        }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <span className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
        Open Community
      </span>
    </motion.div>
  )
}

function GlowingWord({ word, index }: { word: string; index: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 40, filter: "blur(12px)", scale: 0.8 }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
      transition={{
        duration: 0.7,
        delay: 0.3 + index * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        textShadow: "0 0 30px rgba(138,43,226,0.5), 0 0 60px rgba(0,191,255,0.3)",
        scale: 1.05,
        transition: { duration: 0.2 },
      }}
      className="mr-[0.25em] inline-block cursor-default"
    >
      {word}
    </motion.span>
  )
}

export function Hero() {
  const words = headline.split(" ")
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  })
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const heroScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.95])
  const heroY = useTransform(scrollYProgress, [0, 0.8], [0, 80])

  return (
    <section ref={sectionRef} className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      {/* Floating orbs */}
      <div className="pointer-events-none absolute inset-0">
        <FloatingOrb delay={0} size={6} color="rgba(138,43,226,0.8)" x="20%" y="30%" />
        <FloatingOrb delay={1} size={4} color="rgba(0,191,255,0.8)" x="75%" y="25%" />
        <FloatingOrb delay={2} size={5} color="rgba(138,43,226,0.6)" x="60%" y="70%" />
        <FloatingOrb delay={3} size={3} color="rgba(0,191,255,0.6)" x="15%" y="65%" />
        <FloatingOrb delay={0.5} size={8} color="rgba(138,43,226,0.4)" x="85%" y="55%" />
        <FloatingOrb delay={1.5} size={4} color="rgba(0,191,255,0.5)" x="40%" y="80%" />
        <FloatingOrb delay={2.5} size={6} color="rgba(138,43,226,0.5)" x="50%" y="15%" />
      </div>

      {/* Mesh gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-1/4 -top-1/4 h-[600px] w-[600px] rounded-full opacity-30 blur-[120px]"
          style={{ background: "radial-gradient(circle, #8a2be2, transparent 70%)" }}
          animate={{
            scale: [1, 1.15, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -bottom-1/4 -right-1/4 h-[600px] w-[600px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #00bfff, transparent 70%)" }}
          animate={{
            scale: [1, 1.1, 1],
            x: [0, -25, 0],
            y: [0, 15, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <SpotlightEffect />
      <OrbitingRings />

      <motion.div
        className="relative z-10 mx-auto max-w-5xl text-center"
        style={{ opacity: heroOpacity, scale: heroScale, y: heroY }}
      >
        <AnimatedBadge />

        <h1 className="mb-6 text-4xl font-bold tracking-tighter text-foreground sm:text-6xl lg:text-7xl">
          {words.map((word, i) => (
            <GlowingWord key={i} word={word} index={i} />
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          A student-driven chapter building a network of self-learners who
          thrive through collaboration, innovation, and hands-on experience.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.5 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          {/* CTA with conic gradient border */}
          <motion.a
            href="#contact"
            className="group relative rounded-xl p-[2px]"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <div className="conic-border absolute inset-0 rounded-xl opacity-80 transition-opacity duration-200 group-hover:opacity-100" />
            <div className="relative flex items-center gap-2 rounded-[10px] bg-[#030303] px-6 py-3 text-sm font-medium text-[#fafafa] transition-shadow duration-200 group-hover:shadow-[0_0_30px_rgba(138,43,226,0.6)]">
              Join Chapter
              <motion.svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-200 group-hover:translate-x-0.5"
              >
                <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </motion.svg>
            </div>
          </motion.a>
          <motion.a
            href="#about"
            className="rounded-xl border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.04)] px-6 py-3 text-sm font-medium text-muted-foreground transition-all duration-200 hover:bg-[rgba(255,255,255,0.08)] hover:text-foreground"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Learn More
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator with enhanced animation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex h-8 w-5 items-start justify-center rounded-full border border-[rgba(255,255,255,0.15)] p-1"
        >
          <motion.div
            className="h-1.5 w-1 rounded-full bg-[#8a2be2]"
            animate={{
              opacity: [0.5, 1, 0.5],
              boxShadow: [
                "0 0 4px rgba(138,43,226,0.5)",
                "0 0 8px rgba(138,43,226,1)",
                "0 0 4px rgba(138,43,226,0.5)",
              ],
            }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        </motion.div>
      </motion.div>
    </section>
  )
}
