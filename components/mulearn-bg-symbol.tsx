"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"

// The mulearn "µ" symbol rendered as an SVG path for the background
function MuSymbol({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 240" className={className} style={style} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* The µ (mu) character as a vector path */}
      <text
        x="100"
        y="190"
        textAnchor="middle"
        fontSize="220"
        fontWeight="700"
        fontFamily="'Geist', system-ui, sans-serif"
        fill="url(#muGradient)"
      >
        {"µ"}
      </text>
      <defs>
        <linearGradient id="muGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8a2be2" stopOpacity="1" />
          <stop offset="50%" stopColor="#00bfff" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#8a2be2" stopOpacity="1" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export function MulearnBgSymbol() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 360])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.15, 1])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.6, 1], [0.04, 0.07, 0.05, 0.03])
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"])

  return (
    <div ref={containerRef} className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Main large centered symbol */}
      <motion.div
        className="absolute left-1/2 top-1/2"
        style={{
          x: "-50%",
          y,
          rotate,
          scale,
          translateY: "-50%",
        }}
      >
        <motion.div style={{ opacity }}>
          <MuSymbol
            className="h-[800px] w-[800px] sm:h-[1000px] sm:w-[1000px] lg:h-[1200px] lg:w-[1200px]"
            style={{
              filter: "blur(2px)",
            }}
          />
        </motion.div>
      </motion.div>

      {/* Smaller orbiting symbols */}
      <motion.div
        className="absolute right-[5%] top-[15%]"
        style={{
          rotate: useTransform(scrollYProgress, [0, 1], [0, -180]),
        }}
      >
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MuSymbol
            className="h-[120px] w-[120px] opacity-[0.04]"
            style={{ filter: "blur(1px)" }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute bottom-[20%] left-[8%]"
        style={{
          rotate: useTransform(scrollYProgress, [0, 1], [0, 200]),
        }}
      >
        <motion.div
          animate={{
            y: [0, 15, 0],
            x: [0, -10, 0],
            rotate: [0, -15, 15, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MuSymbol
            className="h-[80px] w-[80px] opacity-[0.03]"
            style={{ filter: "blur(1px)" }}
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="absolute right-[15%] top-[60%]"
        style={{
          rotate: useTransform(scrollYProgress, [0, 1], [0, -120]),
        }}
      >
        <motion.div
          animate={{
            y: [0, 25, 0],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <MuSymbol
            className="h-[60px] w-[60px] opacity-[0.03]"
            style={{ filter: "blur(0.5px)" }}
          />
        </motion.div>
      </motion.div>

      {/* Pulsing ring behind the main symbol */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ y }}
      >
        {[600, 800, 1000].map((size, i) => (
          <motion.div
            key={size}
            className="absolute left-1/2 top-1/2 rounded-full border"
            style={{
              width: size,
              height: size,
              x: "-50%",
              y: "-50%",
              borderColor: i % 2 === 0 ? "rgba(138,43,226,0.04)" : "rgba(0,191,255,0.03)",
            }}
            animate={{
              scale: [1, 1.05, 1],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8,
            }}
          />
        ))}
      </motion.div>
    </div>
  )
}
