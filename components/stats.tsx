"use client"

import { useRef, useEffect, useState } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { Users, Trophy, Github } from "lucide-react"

function useCountUp({ target, duration = 2000 }: { target: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const hasStarted = useRef(false)

  useEffect(() => {
    if (!isInView || hasStarted.current) return
    hasStarted.current = true

    const startTime = performance.now()
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, target, duration])

  return { count, ref, isInView }
}

const stats = [
  {
    label: "Members",
    target: 500,
    suffix: "+",
    icon: <Users size={28} />,
    color: "#8a2be2",
  },
  {
    label: "Hackathons",
    target: 25,
    suffix: "+",
    icon: <Trophy size={28} />,
    color: "#00bfff",
  },
  {
    label: "GitHub Repos",
    target: 100,
    suffix: "+",
    icon: <Github size={28} />,
    color: "#8a2be2",
  },
]

export function Stats() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="stats" ref={sectionRef} className="relative px-4 py-24 sm:py-32">
      {/* Section divider glow */}
      <motion.div
        className="pointer-events-none absolute left-1/2 top-0 h-[1px] -translate-x-1/2"
        initial={{ width: 0 }}
        animate={isInView ? { width: "60%" } : {}}
        transition={{ duration: 1.5, ease: "easeOut" }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(138,43,226,0.3), rgba(0,191,255,0.3), transparent)",
        }}
      />

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <motion.div
          className="h-[500px] w-[800px] rounded-full opacity-20 blur-[150px]"
          style={{
            background:
              "radial-gradient(ellipse, rgba(138,43,226,0.3), rgba(0,191,255,0.15), transparent 70%)",
          }}
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span
            className="mb-4 inline-block text-xs font-medium tracking-widest text-[#8a2be2] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.05em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Impact
          </motion.span>
          <motion.h2
            className="text-3xl font-bold tracking-tighter text-foreground sm:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Our Numbers Speak
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCard({
  stat,
  index,
}: {
  stat: (typeof stats)[0]
  index: number
}) {
  const { count, ref, isInView } = useCountUp({
    target: stat.target,
    duration: 2000,
  })

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  useEffect(() => {
    const el = (ref as React.RefObject<HTMLDivElement>).current
    if (!el) return

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      rotateX.set((y - centerY) / centerY * 6)
      rotateY.set((centerX - x) / centerX * 6)
    }

    const handleLeave = () => {
      rotateX.set(0)
      rotateY.set(0)
    }

    el.addEventListener("mousemove", handleMove)
    el.addEventListener("mouseleave", handleLeave)
    return () => {
      el.removeEventListener("mousemove", handleMove)
      el.removeEventListener("mouseleave", handleLeave)
    }
  }, [rotateX, rotateY, ref])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.2, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformPerspective: 1200,
        rotateX: springX,
        rotateY: springY,
      }}
      className="group relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-8 text-center backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(138,43,226,0.3)]"
    >
      {/* Hover glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at center, ${stat.color}10, transparent 70%)`,
        }}
      />

      <motion.div
        className="mx-auto mb-4 inline-flex rounded-xl p-3"
        style={{
          background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}08)`,
        }}
        whileHover={{
          scale: 1.15,
          rotate: [0, -10, 10, 0],
          transition: { duration: 0.5 },
        }}
      >
        <div style={{ color: stat.color }}>{stat.icon}</div>
      </motion.div>

      <motion.div
        className="mb-1 text-4xl font-bold tracking-tighter text-foreground sm:text-5xl"
        animate={isInView ? {
          textShadow: [
            `0 0 0px ${stat.color}00`,
            `0 0 20px ${stat.color}40`,
            `0 0 0px ${stat.color}00`,
          ],
        } : {}}
        transition={{ duration: 2, delay: 1.5, repeat: Infinity, repeatDelay: 3 }}
      >
        {count}
        <span style={{ color: stat.color }}>{stat.suffix}</span>
      </motion.div>
      <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
    </motion.div>
  )
}
