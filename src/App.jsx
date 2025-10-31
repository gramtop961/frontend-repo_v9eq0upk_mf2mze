import Hero from './components/Hero';
import About from './components/About';
import WorkAndProjects from './components/WorkAndProjects';
import ContactFooter from './components/ContactFooter';

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* Global background gradient sweep */}
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(1200px_800px_at_50%_-10%,rgba(224,57,62,0.09),transparent_60%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(900px_700px_at_10%_90%,rgba(94,106,210,0.1),transparent_60%)]" />

      <header className="sticky top-0 z-30 backdrop-blur border-b border-white/10 bg-[#0B0F19]/40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
          <a href="#" className="text-sm font-semibold tracking-tight" style={{ fontFamily: 'Space Grotesk, ui-sans-serif' }}>
            Naveen KL
          </a>
          <nav className="hidden gap-6 text-sm text-white/80 md:flex">
            <a className="hover:text-white" href="#projects">Projects</a>
            <a className="hover:text-white" href="#contact">Contact</a>
          </nav>
          <a href="#resume" className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-white/80 hover:bg-white/10">
            Resume
          </a>
        </div>
      </header>

      <main className="relative">
        <Hero />
        <About />
        <WorkAndProjects />
        <ContactFooter />
      </main>
    </div>
  );
}
