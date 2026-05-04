import Hero from './components/Hero'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Research from './components/Research'
import Footer from './components/Footer'

function App() {
  return (
    <div className="bg-background min-h-screen text-slate-300 relative font-sans selection:bg-primary/30 selection:text-primary overflow-hidden">
      {/* Theme Ambient Background */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[150px] pointer-events-none z-0 animate-pulse-slow"></div>
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-highlight/5 blur-[150px] pointer-events-none z-0 animate-pulse-slow" style={{animationDelay: '2s'}}></div>
      
      <main className="relative z-10 flex flex-col pb-10 max-w-5xl mx-auto px-6 sm:px-12 lg:px-24">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Research />
      </main>
      <Footer />
    </div>
  )
}

export default App
