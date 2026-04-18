import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import LoadingScreen from './components/LoadingScreen'
import PageTransition from './components/PageTransition'
import Dashboard from './pages/Dashboard'
import Species from './pages/Species'
import Oceanography from './pages/Oceanography'
import Fisheries from './pages/Fisheries'
import EDNAPortal from './pages/EDNAPortal'
import ReportDigitizer from './pages/ReportDigitizer'
import Query from './pages/Query'
import Map from './pages/Map'
import FishersVoice from './pages/FishersVoice'

function App() {
  const [loading, setLoading] = useState(true)

  if (loading) {
    return <LoadingScreen onDone={() => setLoading(false)} />
  }

  return (
    <Router>
      <Header />
      <Navbar />
      <main style={{ minHeight: '60vh', padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <PageTransition>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/species" element={<Species />} />
            <Route path="/oceanography" element={<Oceanography />} />
            <Route path="/fisheries" element={<Fisheries />} />
            <Route path="/edna" element={<EDNAPortal />} />
            <Route path="/digitizer" element={<ReportDigitizer />} />
            <Route path="/query" element={<Query />} />
            <Route path="/map" element={<Map />} />
            <Route path="/fishers-voice" element={<FishersVoice />} />
          </Routes>
        </PageTransition>
      </main>
      <Footer />
    </Router>
  )
}

export default App
