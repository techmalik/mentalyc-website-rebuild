import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import AiNoteTaker from './pages/AiNoteTaker'
import AiTreatmentPlanner from './pages/AiTreatmentPlanner'
import AiProgressTracker from './pages/AiProgressTracker'
import AllianceGenie from './pages/AllianceGenie'
import EhrIntegration from './pages/EhrIntegration'
import Pricing from './pages/Pricing'
import Security from './pages/Security'
import GroupPractice from './pages/GroupPractice'
import Reviews from './pages/Reviews'
import About from './pages/About'
import ScrollToTop from './components/ScrollToTop'

function App() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/ai-note-taker" element={<AiNoteTaker />} />
          <Route path="/ai-treatment-planner" element={<AiTreatmentPlanner />} />
          <Route path="/ai-progress-tracker" element={<AiProgressTracker />} />
          <Route path="/alliance-genie" element={<AllianceGenie />} />
          <Route path="/ehr-integration" element={<EhrIntegration />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/security" element={<Security />} />
          <Route path="/group-practice" element={<GroupPractice />} />
          <Route path="/customer-success-stories" element={<Reviews />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
