import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

export default function ContactFooter() {
  return (
    <section id="contact" className="relative mx-auto max-w-7xl px-6 pb-20">
      <div className="grid grid-cols-12 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-7"
        >
          <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>Let’s build something great</h2>
            <p className="mt-2 text-white/80" style={{ fontFamily: 'Inter, ui-sans-serif' }}>
              I’m open to internships and projects focused on web performance, DX tooling, and real-time media.
            </p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input aria-label="Your name" required className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-indigo-400/50" placeholder="Your name" />
              <input aria-label="Your email" type="email" required className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-indigo-400/50" placeholder="Email" />
              <textarea aria-label="Your message" required rows={4} className="sm:col-span-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:ring-2 focus:ring-indigo-400/50" placeholder="Message" />
              <div className="sm:col-span-2">
                <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-indigo-500/30 transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-indigo-400/60">
                  Send
                </button>
              </div>
            </form>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-5"
        >
          <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
            <div>
              <p className="text-sm text-white/70">Socials</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10">
                  <Github className="h-4 w-4" /> GitHub
                </a>
                <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10">
                  <Linkedin className="h-4 w-4" /> LinkedIn
                </a>
                <a href="mailto:someone@example.com" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10">
                  <Mail className="h-4 w-4" /> Email
                </a>
                <a href="#" className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white/80 hover:bg-white/10">
                  <Download className="h-4 w-4" /> Resume
                </a>
              </div>
            </div>
            <div className="text-right text-xs text-white/60">
              <p>
                © {new Date().getFullYear()} Naveen Kumar Lankotu
              </p>
              <p>Crafted with care — Neo‑noir theme</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
