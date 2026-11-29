import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AnimalsPage from './pages/AnimalsPage';
import AiSnapHubPage from './pages/AiSnapHubPage';
import AiSnapCameraPage from './pages/AiSnapCameraPage';
import EmergencyOutbreakPage from './pages/EmergencyOutbreakPage';
import PastureSatelliteRadarPage from './pages/PastureSatelliteRadarPage';
import OneTapVetCallPage from './pages/OneTapVetCallPage';
import HerdDigitalPassportPage from './pages/HerdDigitalPassportPage';
import AudioMarketNewsPage from './pages/AudioMarketNewsPage';
import VoiceMarketplacePage from './pages/VoiceMarketplacePage';
import VetsPage from './pages/VetsPage';
import MarketPage from './pages/MarketPage';
import NewsArticlePage from './pages/NewsArticlePage';
import HealthyHerdShieldPage from './pages/HealthyHerdShieldPage';
import RegisterPage from './pages/auth/RegisterPage';
import LoginPage from './pages/auth/LoginPage';
import ComingSoonPage from './pages/auth/ComingSoonPage';
import RequireFarmer from './pages/auth/RequireFarmer';
import MinistryDashboardPage from './pages/ministry/MinistryDashboardPage';
import RegionalIntelligencePage from './pages/ministry/RegionalIntelligencePage';
import RequireMinistry from './pages/ministry/RequireMinistry';

export default function App() {
  return (
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/dashboard" element={<ComingSoonPage />} />

      <Route element={<RequireMinistry />}>
        <Route path="/ministry/dashboard" element={<MinistryDashboardPage />} />
        <Route path="/ministry/dashboard/region/:regionId" element={<RegionalIntelligencePage />} />
      </Route>

      <Route element={<RequireFarmer />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/animals" element={<AnimalsPage />} />
        <Route path="/ai-snap" element={<AiSnapHubPage />} />
        <Route path="/ai-snap/scan" element={<AiSnapCameraPage />} />
        <Route path="/ai-snap/emergency-outbreak" element={<EmergencyOutbreakPage />} />
        <Route path="/ai-snap/satellite-radar" element={<PastureSatelliteRadarPage />} />
        <Route path="/ai-snap/vet-call" element={<OneTapVetCallPage />} />
        <Route path="/ai-snap/digital-passport" element={<HerdDigitalPassportPage />} />
        <Route path="/ai-snap/audio-market" element={<AudioMarketNewsPage />} />
        <Route path="/ai-snap/voice-marketplace" element={<VoiceMarketplacePage />} />
        <Route path="/vets" element={<VetsPage />} />
        <Route path="/market" element={<MarketPage />} />
        <Route path="/news/:id" element={<NewsArticlePage />} />
        <Route path="/herd-shield" element={<HealthyHerdShieldPage />} />
      </Route>
    </Routes>
  );
}
