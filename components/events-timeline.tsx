"use client"

import { useRef } from "react"
import { motion, useScroll, useSpring, useInView, useTransform } from "framer-motion"
import { Calendar, Code, Trophy, Rocket, Zap } from "lucide-react"

const events = [
  {
    date: "March 2026",
    title: "HackFISAT 3.0",
    description:
      "48-hour hackathon bringing together 300+ developers to build solutions for real-world challenges.",
    icon: <Code size={20} />,
    color: "#8a2be2",
  },
  {
    date: "February 2026",
    title: "Open Source Sprint",
    description:
      "Month-long initiative where members contribute to popular open-source projects and learn collaborative development.",
    icon: <Rocket size={20} />,
    color: "#00bfff",
  },
  {
    date: "January 2026",
    title: "AI/ML Bootcamp",
    description:
      "Intensive 2-week program covering machine learning fundamentals, deep learning, and practical model deployment.",
    icon: <Zap size={20} />,
    color: "#8a2be2",
  },
  {
    date: "December 2025",
    title: "TechFest Awards",
    description:
      "Annual recognition ceremony celebrating outstanding contributions, projects, and community impact.",
    icon: <Trophy size={20} />,
    color: "#00bfff",
  },
  {
    date: "November 2025",
    title: "Cloud Workshop Series",
    description:
      "Hands-on workshops on AWS, GCP, and Azure. Deploy, scale, and manage cloud infrastructure.",
    icon: <Calendar size={20} />,
    color: "#8a2be2",
  },
]

function TimelineEvent({
  event,
  index,
}: {
  event: (typeof events)[0]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-80px" })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -60 : 60, scale: 0.9 }}
      animate={isInView ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-start gap-6 ${
        index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
      }`}
    >
      {/* Content card */}
      <div
        className={`flex-1 ${
          index % 2 === 0 ? "md:text-right" : "md:text-left"
        }`}
      >
        <motion.div
          className="group rounded-2xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.03)] p-5 backdrop-blur-xl transition-all duration-300 hover:border-[rgba(138,43,226,0.3)]"
          whileHover={{
            y: -4,
            boxShadow: `0 8px 30px rgba(${event.color === "#8a2be2" ? "138,43,226" : "0,191,255"},0.1)`,
          }}
        >
          <motion.span
            className="mb-2 inline-block text-xs font-medium tracking-wider uppercase"
            style={{ color: event.color }}
            initial={{ opacity: 0, x: index % 2 === 0 ? 20 : -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {event.date}
          </motion.span>
          <h3 className="mb-1 text-base font-bold tracking-tight text-foreground sm:text-lg">
            {event.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {event.description}
          </p>
        </motion.div>
      </div>

      {/* Center dot */}
      <div className="absolute left-[-32px] top-5 z-10 hidden md:block" style={{ left: "calc(50% - 16px)" }}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, type: "spring", stiffness: 200 }}
          className="flex h-8 w-8 items-center justify-center rounded-full border"
          style={{
            borderColor: `${event.color}66`,
            backgroundColor: `${event.color}1a`,
            color: event.color,
            boxShadow: `0 0 20px ${event.color}33`,
          }}
          whileHover={{
            scale: 1.3,
            boxShadow: `0 0 30px ${event.color}66`,
          }}
        >
          {event.icon}
        </motion.div>
      </div>

      {/* Spacer for other side */}
      <div className="hidden flex-1 md:block" />
    </motion.div>
  )
}

export function EventsTimeline() {
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" })

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  })

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <section id="events" ref={sectionRef} className="relative px-4 py-24 sm:py-32">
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

      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <motion.span
            className="mb-4 inline-block text-xs font-medium tracking-widest text-[#00bfff] uppercase"
            initial={{ opacity: 0, letterSpacing: "0.05em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.2em" } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Timeline
          </motion.span>
          <motion.h2
            className="text-3xl font-bold tracking-tighter text-foreground sm:text-5xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            Events & Initiatives
          </motion.h2>
          <motion.p
            className="mx-auto mt-4 max-w-xl text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            From hackathons to bootcamps, our events are designed to push
            boundaries and unlock potential.
          </motion.p>
        </motion.div>

        <div ref={containerRef} className="relative">
          {/* Animated vertical line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-[2px] -translate-x-1/2 md:block">
            <div className="h-full w-full bg-[rgba(255,255,255,0.05)]" />
            <motion.div
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-0 top-0 h-full w-full bg-gradient-to-b from-[#8a2be2] to-[#00bfff]"
            />
            {/* Glowing dot at the progress tip */}
            <motion.div
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#8a2be2]"
              style={{
                top: useTransform(scaleY, [0, 1], ["0%", "100%"]),
                boxShadow: "0 0 15px rgba(138,43,226,0.8), 0 0 30px rgba(138,43,226,0.4)",
              }}
            />
          </div>

          <div className="flex flex-col gap-8 md:gap-12">
            {events.map((event, i) => (
              <TimelineEvent key={event.title} event={event} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
