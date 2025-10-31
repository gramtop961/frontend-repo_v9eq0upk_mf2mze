import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';
import Spline from '@splinetool/react-spline';

const container = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e) => setMouse({ x: e.clientX, y: e.clientY });
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section className="relative min-h-[92vh] w-full overflow-hidden rounded-b-3xl bg-gradient-to-br from-[#0B0F19] via-[#141327] to-[#271433]">
      {/* Spline 3D scene */}
      <div className="absolute inset-0 z-0">
        <Spline
          scene="https://prod.spline.design/VJLoxp84lCdVfdZu/scene.splinecode"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      {/* Subtle gradient overlays for cinematic feel (don't block interaction) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(750px_450px_at_75%_20%,rgba(224,57,62,0.12),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(700px_400px_at_20%_80%,rgba(94,106,210,0.12),transparent_60%)]" />

      {/* Cursor glow */}
      <div
        className="pointer-events-none absolute -inset-px z-10 transition-transform"
        style={{
          background: `radial-gradient(400px 300px at ${mouse.x}px ${mouse.y}px, rgba(94,106,210,0.15), transparent 60%)`,
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-12 gap-6 px-6 pt-28 pb-24 sm:pt-32">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="col-span-12 md:col-span-7 lg:col-span-6"
        >
          <motion.span variants={item} className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-white/80 backdrop-blur">
            Design-driven Frontend Developer
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl"
            style={{ fontFamily: 'Space Grotesk, ui-sans-serif, system-ui' }}
          >
            Naveen Kumar Lankotu
          </motion.h1>

          <motion.p variants={item} className="mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg" style={{ fontFamily: 'Inter, ui-sans-serif, system-ui' }}>
            B.Tech CSE, IIIT Sri City — CGPA 9.3/10. I craft modern, performant interfaces with an obsession for detail, motion, and developer experience.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-xl bg-[#E0393E] px-4 py-2 text-sm font-medium text-white shadow-lg shadow-[#E0393E]/30 transition hover:translate-y-[-2px] hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-[#E0393E]/60">
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white/90 backdrop-blur transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/30">
              Contact
            </a>
            <a
              href="#resume"
              className="inline-flex items-center gap-2 rounded-xl border border-indigo-500/30 bg-indigo-500/10 px-4 py-2 text-sm font-medium text-indigo-200 backdrop-blur transition hover:bg-indigo-500/20 focus:outline-none focus:ring-2 focus:ring-indigo-400/50"
            >
              <Download className="h-4 w-4" /> Resume
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-10 grid max-w-lg grid-cols-3 gap-3 text-xs text-white/70">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <p className="text-[10px] uppercase tracking-wide text-white/50">CGPA</p>
              <p className="mt-1 text-white">9.3/10</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <p className="text-[10px] uppercase tracking-wide text-white/50">Focus</p>
              <p className="mt-1 text-white">Web Performance</p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-3 backdrop-blur">
              <p className="text-[10px] uppercase tracking-wide text-white/50">Mode</p>
              <p className="mt-1 text-white">Design × Code</p>
            </div>
          </motion.div>
        </motion.div>

        <div className="col-span-12 md:col-span-5 lg:col-span-6" />
      </div>
    </section>
  );
}
