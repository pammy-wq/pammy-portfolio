import angel from './assets/angel-statue.png'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function PortfolioAngelAesthetic() {
  const [showIntro, setShowIntro] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2600)
    return () => clearTimeout(timer)
  }, [])
  const skills = [
    ['HTML', 'CSS', 'JavaScript', 'React', 'UI Design'],
    ['C#', '.NET', 'SQL', 'APIs', 'Git'],
    ['Figma', 'UX', 'Wireframe', 'Portfolio', 'Design Dark'],
  ];

  const experiences = [
    {
      year: '2025',
      role: 'Analista de Sistemas & Product Design',
      place: 'Projetos pessoais',
      text: 'Desenvolvimento de aplicações web e sistemas com foco em design elegante, funcionalidade e experiência do usuário. Estudo contínuo em C#, front-end e estrutura de sistemas.',
    },
    {
      year: '2024',
      role: 'Front-end & UI Design',
      place: 'Portfólio autoral',
      text: 'Criação de interfaces modernas com estética dark, páginas inspiradas em arte e desenvolvimento de identidade visual para projetos pessoais.',
    },
  ];

  return (
    <>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black"
          >
            <motion.h1
              initial={{ opacity: 0, letterSpacing: '0.6em', y: 20 }}
              animate={{ opacity: 1, letterSpacing: '0.2em', y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 1.5 }}
              className="text-6xl md:text-8xl font-light uppercase tracking-[0.2em] text-white"
            >
              Pammy
            </motion.h1>
          </motion.div>
        )}
      </AnimatePresence>

      {!showIntro && (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 opacity-20 pointer-events-none bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.12),transparent_40%)]" />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-zinc-900 via-black to-black" />

      <nav className="relative z-10 flex justify-between items-center px-8 py-6 border-b border-white/10">
        <h1 className="text-2xl font-light tracking-[0.2em] uppercase">Pamela Everett</h1>
        <div className="flex gap-6 text-sm text-zinc-300">
          <span>Home</span>
          <span>About</span>
          <span>Projects</span>
          <span>Contact</span>
        </div>
      </nav>

      <section className="relative z-10 grid md:grid-cols-2 gap-10 px-8 md:px-16 py-20 items-center">
        <div>
          <p className="text-zinc-400 uppercase tracking-[0.3em] text-sm mb-4">Exhibition concept</p>
          <h2 className="text-6xl md:text-7xl font-light leading-tight">
            The art of <span className="text-zinc-500">code</span>
          </h2>
          <p className="mt-8 text-zinc-300 leading-8 max-w-xl text-lg">
            Sou estudante de TI com foco em análise de sistemas, experiência do usuário e design de interfaces. Gosto de transformar necessidades de negócio em fluxos claros, telas intuitivas e soluções digitais elegantes. Meu interesse está em requisitos, prototipação, UX e estrutura de produtos tecnológicos.
          </p>
        </div>

        <div className="relative flex justify-center">
          <div className="absolute inset-0 blur-3xl bg-white/10 rounded-full" />
          <img
            src={angel}
            alt="statue"
           className="relative w-full max-w-md h-[500px] object-contain opacity-90"
          />
        </div>
      </section>

      <section className="relative z-10 px-8 md:px-16 py-12">
        <h3 className="text-5xl font-light mb-10">Skills & Technologies</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {skills.map((group, i) => (
            <div key={i} className="bg-zinc-950 border border-white/10 rounded-3xl p-6 shadow-2xl">
              <h4 className="text-xl mb-4 font-medium">Developer</h4>
              <div className="flex flex-wrap gap-3">
                {group.map((item) => (
                  <span
                    key={item}
                    className="px-4 py-2 rounded-full border border-white/20 text-sm text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative z-10 px-8 md:px-16 py-16">
        <h3 className="text-5xl font-light mb-12">Experience</h3>
        <div className="space-y-8">
          {experiences.map((exp, i) => (
            <div key={i} className="flex gap-6 items-start">
              <div className="min-w-20 h-20 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center text-lg">
                {exp.year}
              </div>
              <div className="flex-1 bg-zinc-950 border border-white/10 rounded-3xl p-8">
                <h4 className="text-2xl font-medium">{exp.role}</h4>
                <p className="text-zinc-500 mt-1">{exp.place}</p>
                <p className="text-zinc-300 mt-4 leading-7">{exp.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <footer className="relative z-10 px-8 md:px-16 py-16 border-t border-white/10">
        <h3 className="text-3xl font-light mb-6">Contact</h3>
        <p className="text-zinc-400">GitHub: github.com/pammy-wq</p>
      </footer>
      </div>
      )}
    </>
  );
}
