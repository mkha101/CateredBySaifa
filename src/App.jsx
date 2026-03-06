import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <Testimonials />
        <p className="p-8">Contact coming...</p>
      </main>
    </div>
  )
}

export default App
