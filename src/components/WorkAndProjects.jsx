import { motion } from 'framer-motion';
import { Rocket, ExternalLink, Github, Trophy } from 'lucide-react';

const card = {
  hidden: { opacity: 0, y: 18 },
  show: (i = 1) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] } }),
};

function Case({ title, desc, tags = [], links = [] }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-1 hover:bg-white/10 hover:shadow-xl hover:shadow-black/30">
      <div className="flex items-start justify-between gap-3">
        <h4 className="text-base font-medium text-white">{title}</h4>
        <div className="flex items-center gap-2">
          {links.map((l, idx) => (
            <a key={idx} href={l.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 text-[11px] text-white/80 hover:bg-white/10">
              {l.icon}
              {l.label}
            </a>
          ))}
        </div>
      </div>
      <p className="mt-2 text-sm text-white/75">{desc}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t} className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[11px] text-white/70">
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function WorkAndProjects() {
  return (
    <section id="projects" className="relative mx-auto max-w-7xl px-6 py-20">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl" style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>Experience & Projects</h2>
          <p className="mt-2 text-white/75" style={{ fontFamily: 'Inter, ui-sans-serif' }}>Selected work showcasing problem-solving, design systems, and performance.</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-white/70">
          <Trophy className="h-4 w-4 text-amber-300" />
          <span>Impact-driven builds</span>
        </div>
      </div>

      {/* Experience */}
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} className="grid grid-cols-12 gap-6">
        <motion.div variants={card} className="col-span-12 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.03] p-6 backdrop-blur">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <h3 className="flex items-center gap-2 text-lg font-medium text-white">
              <Rocket className="h-5 w-5 text-[#E0393E]" /> Software Engineering Intern — Tally Education Pvt Ltd
            </h3>
            <span className="text-xs text-white/60">May–Jul 2025</span>
          </div>
          <div className="mt-3 grid gap-3 text-sm text-white/80 md:grid-cols-3">
            <div>
              <p className="text-white/60">Problem</p>
              <p>Releases struggled with distribution speed, reliability, and bandwidth constraints.</p>
            </div>
            <div>
              <p className="text-white/60">Solution</p>
              <p>Built a P2P-based delivery system with peer discovery, concurrency control, and bandwidth optimization.</p>
            </div>
            <div>
              <p className="text-white/60">Result</p>
              <p>Significant reduction in server load and improved user perceived latency for updates.</p>
            </div>
          </div>
        </motion.div>

        {/* Projects grid */}
        <motion.div variants={card} custom={1} className="col-span-12 grid grid-cols-12 gap-6">
          <div className="col-span-12 md:col-span-6">
            <Case
              title="Coding Platform"
              desc="Online judge with Docker-based secure execution, sandboxing, and scalable queues."
              tags={["Docker", "FastAPI", "Queues", "Security"]}
              links={[
                {
                  href: '#',
                  label: 'GitHub',
                  icon: <Github className="h-3.5 w-3.5" />,
                },
                {
                  href: '#',
                  label: 'Demo',
                  icon: <ExternalLink className="h-3.5 w-3.5" />,
                },
              ]}
            />
          </div>
          <div className="col-span-12 md:col-span-6">
            <Case
              title="UploadXpro"
              desc="Telegram media uploader with async queue & FFmpeg — serving 24K+ users."
              tags={["Telegram", "FFmpeg", "Async", "Scalability"]}
              links={[
                {
                  href: '#',
                  label: 'GitHub',
                  icon: <Github className="h-3.5 w-3.5" />,
                },
                {
                  href: '#',
                  label: 'Demo',
                  icon: <ExternalLink className="h-3.5 w-3.5" />,
                },
              ]}
            />
          </div>
          <div className="col-span-12 md:col-span-6">
            <Case
              title="TheMazeOfOsiris"
              desc="FastAPI puzzle backend enabling per-team scoring and competitive play."
              tags={["FastAPI", "MongoDB", "Game"]}
              links={[
                {
                  href: '#',
                  label: 'GitHub',
                  icon: <Github className="h-3.5 w-3.5" />,
                },
              ]}
            />
          </div>
          <div className="col-span-12 md:col-span-6">
            <Case
              title="Maatricare"
              desc="AI-powered postpartum care app (Next.js + Flutter) with empathetic UX."
              tags={["Next.js", "Flutter", "AI"]}
              links={[
                {
                  href: '#',
                  label: 'Case Study',
                  icon: <ExternalLink className="h-3.5 w-3.5" />,
                },
              ]}
            />
          </div>
        </motion.div>

        {/* Research */}
        <motion.div variants={card} custom={2} className="col-span-12 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
          <h3 className="text-lg font-medium text-white">Research: Virtual Human Balance & Uprightness</h3>
          <p className="mt-2 text-sm text-white/80">Explored posture estimation with MediaPipe + OpenCV. Built evaluation pipeline and analytics to quantify uprightness and balance metrics in real time.</p>
          <a href="#" className="mt-3 inline-flex items-center gap-2 text-sm text-indigo-300 hover:text-white">
            Read abstract <ExternalLink className="h-4 w-4" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
