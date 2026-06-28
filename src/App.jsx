import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import FeaturesGrid from './components/FeaturesGrid.jsx'
import IndustryFocus from './components/IndustryFocus.jsx'
import ResearchCTA from './components/ResearchCTA.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-300">
      <Navbar />
      <main>
        <Hero />
        <FeaturesGrid />
        <IndustryFocus />
        <ResearchCTA />
      </main>
      <Footer />
    </div>
  )
}
