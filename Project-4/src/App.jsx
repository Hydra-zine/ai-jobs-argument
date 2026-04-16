import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatCards from './components/StatCards'
import DataChart from './components/DataChart'
import ProblemSection from './components/ProblemSection'
import PillarsGrid from './components/PillarsGrid'
import Counterargument from './components/Counterargument'
import Sources from './components/Sources'
import Footer from './components/Footer'

export default function App() {
  return (
    <div style={{ minHeight: '100vh' }}>
      <Navbar />
      <main>
        <Hero />
        <StatCards />
        <DataChart />
        <ProblemSection />
        <PillarsGrid />
        <Counterargument />
        <Sources />
      </main>
      <Footer />
    </div>
  )
}
