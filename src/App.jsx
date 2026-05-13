import About from './components/About'
import Availability from './components/Availability'
import Contact from './components/Contact'
import Education from './components/Education'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Value from './components/Value'

function App() {
  return (
    <div className="min-h-screen overflow-hidden text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <Availability />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Value />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
