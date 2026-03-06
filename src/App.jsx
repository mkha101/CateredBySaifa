import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Gallery from './components/Gallery'

function App() {
  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Gallery />
        <p className="p-8">More sections coming...</p>
      </main>
    </div>
  )
}

export default App
