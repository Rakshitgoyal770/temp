import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 px-6 py-4 flex justify-between items-center">
        <span className="text-xl font-black tracking-tighter cursor-pointer">RAKSHIT<span className="text-blue-600">.</span></span>
        <div className="hidden md:flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
          <Link href="#about" className="hover:text-white transition-all">About</Link>
          <Link href="#projects" className="hover:text-white transition-all">Projects</Link>
          <Link href="#contact" className="hover:text-white transition-all">Contact</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="about" className="pt-40 pb-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <div className="inline-block px-3 py-1 bg-blue-600/10 border border-blue-600/20 rounded-full text-[10px] font-bold tracking-[0.2em] text-blue-500 mb-6 uppercase">
            Full-Stack Engineer @ USICT
          </div>
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-[0.9]">
            Software <br /> <span className="text-zinc-500">Engineer.</span>
          </h1>
          <p className="text-zinc-400 text-lg max-w-md leading-relaxed mb-10">
            Passionate about crafting highly interactive, 3D-integrated web applications. Specializing in architecting scalable React components and robust Node.js backends.
          </p>
          <div className="flex gap-4">
            {/* Ensure you place your resume as 'Resume.pdf' in the 'public' folder */}
            <a 
              href="/Resume.pdf" 
              download 
              className="bg-white text-black px-8 py-4 rounded-full font-bold text-sm hover:bg-zinc-200 transition-all text-center"
            >
              Download CV
            </a>
            <Link href="#projects" className="px-8 py-4 rounded-full font-bold text-sm border border-white/10 hover:bg-white/5 transition-all text-center">
              My Work →
            </Link>
          </div>
        </div>

        <div className="relative aspect-square max-w-md mx-auto w-full">
          <div className="absolute inset-0 bg-blue-600 rounded-[3rem] rotate-6 opacity-20 blur-2xl"></div>
          <div className="relative h-full w-full rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
            <Image 
              src="/My.jpg" 
              alt="Rakshit Goyal" 
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
              priority
            />
          </div>
        </div>
      </section>

      {/* Professional Background Slide */}
      <section className="py-20 bg-zinc-900/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <div>
            <div className="text-3xl font-black text-white">2+</div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2">Cybersecurity Internships (CDAC)</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">SIH</div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2">Qualifier</div>
          </div>
          <div>
            <div className="text-3xl font-black text-white">4th Sem</div>
            <div className="text-[10px] text-zinc-500 uppercase tracking-widest mt-2">CSE USICT</div>
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-blue-500 mb-16">Featured Projects</h2>
        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Project 1: SyncFlow */}
          <div className="group bg-zinc-900/40 border border-white/5 rounded-[2.5rem] p-1 overflow-hidden hover:border-blue-500/30 transition-all">
            <div className="bg-zinc-900 rounded-[2.3rem] p-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl font-black mb-4">SyncFlow</h3>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  A real-time collaborative project management tool. Built to handle team synchronization using a robust Node.js backend and React frontend.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-[10px] font-bold px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400">REACT</span>
                <span className="text-[10px] font-bold px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400">NODE.JS</span>
              </div>
            </div>
          </div>

          {/* Project 2: GrowIn Bharat */}
          <div className="group bg-zinc-900/40 border border-white/5 rounded-[2.5rem] p-1 overflow-hidden hover:border-blue-500/30 transition-all">
            <div className="bg-zinc-900 rounded-[2.3rem] p-10 h-full flex flex-col justify-between">
              <div>
                <h3 className="text-4xl font-black mb-4">GrowIn Bharat</h3>
                <p className="text-zinc-400 mb-8 leading-relaxed">
                  Developing digital solutions to empower local markets. This full-stack application focuses on scalability and high-performance user experiences.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="text-[10px] font-bold px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400">NEXT.JS</span>
                <span className="text-[10px] font-bold px-4 py-2 bg-white/5 border border-white/10 rounded-full text-zinc-400">MONGODB</span>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Expertise/Skills Section */}
      <section className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-zinc-500 mb-12">Core Technical Stack</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {['React.js', 'Next.js', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Docker', 'AWS'].map((skill) => (
            <div key={skill} className="p-6 bg-zinc-900/50 border border-white/5 rounded-2xl text-center font-bold text-zinc-300 hover:bg-white/5 transition-all cursor-default">
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section Slide */}
      <section id="contact" className="py-32 px-6 max-w-4xl mx-auto text-center">
        <div className="inline-block mb-8 px-4 py-2 bg-white/5 rounded-full text-xs font-bold tracking-widest text-zinc-500">
          AVAILABLE FOR INTERNSHIPS
        </div>
        <h2 className="text-5xl md:text-8xl font-black mb-10 leading-tight">
          Let's build <br /> <span className="text-blue-600 italic">together.</span>
        </h2>
        <p className="text-zinc-500 mb-12 text-lg md:text-xl max-w-2xl mx-auto">
          Currently seeking Software Engineering roles for the upcoming 2026-27 placement season. Based in India.
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
          <a href="mailto:rakshitgoyal770@gmail.com" className="bg-white text-black px-10 py-5 rounded-full font-black hover:bg-zinc-200 transition-all text-xs w-full md:w-auto">
            EMAIL ME
          </a>
          <a href="https://www.linkedin.com/in/rakshit-goyal-483798301" target="_blank" className="px-10 py-5 rounded-full font-black border border-white/10 hover:bg-blue-600 transition-all text-xs w-full md:w-auto">
            LINKEDIN
          </a>
          <a href="https://github.com/Rakshitgoyal770" target="_blank" className="px-10 py-5 rounded-full font-black border border-white/10 hover:bg-white/10 transition-all text-xs w-full md:w-auto">
            GITHUB
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 text-center">
        <p className="text-[10px] text-zinc-600 uppercase tracking-[0.5em]">
          &copy; 2026 Rakshit Goyal &bull; USICT Computer Science
        </p>
      </footer>
    </main>
  );
}