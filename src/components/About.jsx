import { motion } from 'framer-motion';
import { Award, Users, BookOpen } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

function Badge({ children }) {
  return (
    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80 backdrop-blur">
      {children}
    </span>
  );
}

export default function About() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 py-20">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={fadeUp} className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-5">
          <h2 className="text-2xl font-semibold text-white sm:text-3xl" style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>
            About
          </h2>
          <p className="mt-4 text-white/80" style={{ fontFamily: 'Inter, ui-sans-serif' }}>
            I’m a design-driven frontend developer from Andhra Pradesh, India. I love building crisp interfaces with buttery motion, pixel-precise visual systems, and excellent performance. I care deeply about accessibility and developer experience.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            <Badge>Design-driven developer</Badge>
            <Badge>Perf-first UX</Badge>
            <Badge>DX tooling</Badge>
            <Badge>Real-time Media</Badge>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-7 grid grid-cols-12 gap-4">
          <motion.div variants={fadeUp} className="col-span-12 sm:col-span-6 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center gap-3 text-white">
              <Award className="h-5 w-5 text-[#E0393E]" />
              <h3 className="font-medium">Achievements</h3>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
              <li>SIH Finalist (2024)</li>
              <li>Amazon ML Summer School — Top 0.5% of 61K+</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="col-span-12 sm:col-span-6 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center gap-3 text-white">
              <Users className="h-5 w-5 text-indigo-400" />
              <h3 className="font-medium">Leadership & Community</h3>
            </div>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-white/80">
              <li>Team Lead, Abhisarga Tech Team (8 members)</li>
              <li>Core Member, Enigma Club (WebRTC workshop)</li>
            </ul>
          </motion.div>

          <motion.div variants={fadeUp} className="col-span-12 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
            <div className="flex items-center gap-3 text-white">
              <BookOpen className="h-5 w-5 text-indigo-300" />
              <h3 className="font-medium">Skills</h3>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-sm text-white/80 md:grid-cols-4">
              <div>
                <p className="text-white/60">Programming</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge>TypeScript</Badge>
                  <Badge>Python</Badge>
                  <Badge>Go</Badge>
                </div>
              </div>
              <div>
                <p className="text-white/60">Frontend</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge>React</Badge>
                  <Badge>Next.js</Badge>
                  <Badge>Tailwind</Badge>
                  <Badge>Framer Motion</Badge>
                </div>
              </div>
              <div>
                <p className="text-white/60">Backend</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge>FastAPI</Badge>
                  <Badge>Node.js</Badge>
                  <Badge>MongoDB</Badge>
                  <Badge>Docker</Badge>
                </div>
              </div>
              <div>
                <p className="text-white/60">Dev Tools</p>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  <Badge>Git</Badge>
                  <Badge>Vercel</Badge>
                  <Badge>FFmpeg</Badge>
                  <Badge>WebRTC</Badge>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
