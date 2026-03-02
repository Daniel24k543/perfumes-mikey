import Navbar from '../components/shared/Navbar'
import Footer from '../components/shared/Footer'
import LandingPage from '../components/client/LandingPage'

export default function Home() {
  return (
    <div style={{ background: 'var(--obsidian-black)', minHeight: '100vh' }}>
      <Navbar />
      {/* Espaciado para el navbar fijo */}
      <div style={{ paddingTop: '64px' }}>
        <LandingPage />
        <Footer />
      </div>
    </div>
  )
}
