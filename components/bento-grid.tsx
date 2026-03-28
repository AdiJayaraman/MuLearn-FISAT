"use client"

import { useRef, useEffect } from "react"
import { motion, useInView, useMotionValue, useSpring } from "framer-motion"
import { BookOpen, Users, Layers, FolderGit2 } from "lucide-react"

interface BentoCellProps {
  title: string
  description: string
  icon: React.ReactNode
  className?: string
  delay?: number
  shimmer?: boolean
}

function BentoCell({ title, description, icon, className = "", delay = 0, shimmer = false }: BentoCellProps) {
  const ref = useRef<HTMLDivElement>(null)
  const spotlightRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 200, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 200, damping: 20 })

  useEffect(() => {
    const el = ref.current
    const spot = spotlightRef.current
    if (!el || !spot) return

    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const centerX = rect.width / 2
      const centerY = rect.height / 2
      const tiltX = (y - centerY) / centerY * 8
      const tiltY = (centerX - x) / centerX * 8
      rotateX.set(tiltX)
      rotateY.set(tiltY)
      spot.style.background = `radial-gradient(400px circle at ${x}px ${y}px, rgba(138,43,226,0.1), transparent 50%)`
    }

    const handleLeave = () => {
      rotateX.set(0)
      rotateY.set(0)
      spot.style.background = "transparent"
    }

    el.addEventListener("mousemove", handleMove)
    el.addEventListener("mouseleave", handleLeave)
    return () => {
      el.removeEventListener("mousemove", handleMove)
      el.removeEventListener("mouseleave", handleLeave)
    }
  }, [rotateX, rotateY])

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{
        transformPerspective: 1200,
        rotateX: springX,
        rotateY: springY,
      }}
      className={`group relative overflow-hidden rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-6 backdrop-blur-xl transition-colors duration-300 hover:border-[rgba(138,43,226,0.3)] sm:p-8 ${className}`}
    >
      <div ref={spotlightRef} className="pointer-events-none absolute inset-0 transition-all duration-300" />
      {shimmer && (
        <div className="shimmer pointer-events-none absolute inset-0 rounded-2xl" />
      )}

      {/* Animated border glow on hover */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          boxShadow: "inset 0 0 30px rgba(138,43,226,0.05)",
        }}
      />

      <div className="relative z-10">
        <motion.div
          className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-[rgba(138,43,226,0.15)] to-[rgba(0,191,255,0.1)] p-3"
          whileHover={{
            scale: 1.1,
            rotate: [0, -5, 5, 0],
            transition: { duration: 0.4 },
          }}
        >
          {icon}
        </motion.div>
        <h3 className="mb-2 text-lg font-bold tracking-tight text-foreground sm:text-xl">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>
      </div>
    </motion.div>
  )
}

export function BentoGrid() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  return (
    <section id="about" ref={sectionRef} className="relative px-4 py-24 sm:py-32">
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

      <div className="mx-auto max-w-6xl">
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
            About
          </motion.span>
          <motion.h2
            className="text-3xl font-bold tracking-tighter text-foreground sm:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {"About µLearn"}
          </motion.h2>
          <motion.p
            className="mx-auto mt-4 max-w-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            A learning ecosystem where curiosity meets community. Explore, build,
            and grow with us.
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2">
          <BentoCell
            title="Learning by Doing"
            description="We believe in project-based learning. Build real-world applications, contribute to open source, and develop tangible skills that matter."
            icon={<BookOpen size={24} className="text-[#8a2be2]" />}
            className="lg:col-span-2 lg:row-span-2"
            delay={0}
            shimmer
          />
          <BentoCell
            title="Community Driven"
            description="Connect with peers, mentors, and industry professionals in a thriving learning network."
            icon={<Users size={24} className="text-[#00bfff]" />}
            className="lg:col-span-1 lg:row-span-1"
            delay={0.15}
          />
          <BentoCell
            title="Skill Tracks"
            description="Structured learning paths in Web Dev, AI/ML, Cloud, and more. Progress at your own pace with guided milestones."
            icon={<Layers size={24} className="text-[#8a2be2]" />}
            className="lg:col-span-1 lg:row-span-2"
            delay={0.3}
          />
          <BentoCell
            title="Projects"
            description="Ship real projects that solve real problems."
            icon={<FolderGit2 size={24} className="text-[#00bfff]" />}
            className="lg:col-span-1 lg:row-span-1"
            delay={0.45}
          />
        </div>
      </div>
    </section>
  )
}
