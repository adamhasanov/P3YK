import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { MapPin, Layers, Maximize } from 'lucide-react';
import TopBar from '../../components/ministry/TopBar';
import Sidebar from '../../components/ministry/Sidebar';
import Breadcrumb from '../../components/ministry/Breadcrumb';
import AzerbaijanMap from '../../components/ministry/AzerbaijanMap';
import ActionSuite from '../../components/ministry/ActionSuite';
import RegionSummaryCard from '../../components/ministry/RegionSummaryCard';
import HealthIntelligencePanel from '../../components/ministry/HealthIntelligencePanel';
import VeterinaryIntelligencePanel from '../../components/ministry/VeterinaryIntelligencePanel';
import EnvironmentalIntelligencePanel from '../../components/ministry/EnvironmentalIntelligencePanel';
import PredictiveIntelligencePanel from '../../components/ministry/PredictiveIntelligencePanel';
import ReportOutbreakModal from '../../components/ministry/ReportOutbreakModal';
import ToastStack from '../../components/ministry/ToastStack';
import ShareQrModal from '../../components/ShareQrModal';
import { REGION_MARKERS } from './mockMinistryData';
import { REGION_INTELLIGENCE, REGION_SHORT_NAMES } from './regionIntelligenceData';
import type { MinistryNavKey, ToastMessage } from './types';

let toastId = 0;

// React Router reuses the same component instance across param changes at the same route
// position, so a plain `useParams()` read here would leak local state (toasts, open popups,
// quarantine) from the previously viewed region. Keying the inner view by regionId forces a
// fresh mount whenever the drill-down target changes.
export default function RegionalIntelligencePage() {
  const { regionId } = useParams<{ regionId: string }>();
  return <RegionalIntelligenceView key={regionId} regionId={regionId} />;
}

function RegionalIntelligenceView({ regionId }: { regionId?: string }) {
  const navigate = useNavigate();

  const marker = REGION_MARKERS.find((m) => m.id === regionId);
  const intel = regionId ? REGION_INTELLIGENCE[regionId] : undefined;

  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null);
  const [quarantined, setQuarantined] = useState<Set<string>>(new Set());
  const [showReportModal, setShowReportModal] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [showLabels, setShowLabels] = useState(false);
  const [heatView, setHeatView] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const pushToast = (text: string) => {
    const id = `t-${++toastId}`;
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  if (!marker || !intel) {
    return <Navigate to="/ministry/dashboard" replace />;
  }

  const shortName = REGION_SHORT_NAMES[marker.id] ?? marker.name;

  const handleIsolate = (regionIdToIsolate: string, regionName: string) => {
    setQuarantined((prev) => new Set(prev).add(regionIdToIsolate));
    pushToast(`${regionName} marked as Quarantined.`);
  };

  const handleDetails = (clickedRegionId: string) => {
    if (clickedRegionId === marker.id) return;
    navigate(`/ministry/dashboard/region/${clickedRegionId}`);
  };

  const handleDispatch = () => {
    pushToast(`Mobile vet unit dispatched to ${marker.name}.`);
  };

  const handleQuarantineWarning = () => {
    pushToast(`Localized quarantine warning issued for ${marker.name}.`);
  };

  const handleExport = () => {
    pushToast(`AKIA compliance report exported for ${marker.name}.`);
  };

  return (
    <div className="min-w-[1280px] w-full min-h-screen bg-[#0a0a0f] flex flex-col text-[#e5e7eb]">
      <TopBar centerContent={<Breadcrumb regionName={marker.name.toUpperCase()} />} />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          active={'regional-analytics' as MinistryNavKey}
          onNavChange={() => navigate('/ministry/dashboard')}
          onReportOutbreak={() => setShowReportModal(true)}
          onSettingsClick={() => setShowQrModal(true)}
        />

        <main className="flex-1 flex flex-col p-6 gap-4 overflow-y-auto">
          <h1 className="text-white font-extrabold text-2xl tracking-tight">
            {shortName} Regional Intelligence
          </h1>

          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-white font-extrabold text-lg tracking-tight">
                AZERBAIJAN TERRITORY
              </h2>
              <p className="text-[#6b7280] text-[11px] font-mono mt-1">
                40.1°N 47.5°E // GRID REF AZ-7739
              </p>
            </div>
            <div className="flex items-center gap-2">
              <MapToggleButton
                icon={MapPin}
                active={showLabels}
                onClick={() => setShowLabels((v) => !v)}
                label="Toggle region labels"
              />
              <MapToggleButton
                icon={Layers}
                active={heatView}
                onClick={() => setHeatView((v) => !v)}
                label="Toggle heat layer"
              />
              <MapToggleButton
                icon={Maximize}
                active={expanded}
                onClick={() => setExpanded((v) => !v)}
                label="Toggle expanded view"
              />
            </div>
          </div>

          <div className="relative">
            <AzerbaijanMap
              markers={REGION_MARKERS}
              quarantined={quarantined}
              selectedMarkerId={selectedMarkerId}
              onSelectMarker={setSelectedMarkerId}
              onCloseMarker={() => setSelectedMarkerId(null)}
              onIsolate={handleIsolate}
              onDetails={handleDetails}
              showLabels={showLabels}
              heatView={heatView}
              expanded={expanded}
              focusRegionId={marker.id}
              focusZoom={10}
            />
            <div className="absolute top-4 right-4 z-[400] pointer-events-none">
              <div className="pointer-events-auto">
                <RegionSummaryCard marker={marker} intel={intel} title={`${shortName.toUpperCase()} SUMMARY`} />
              </div>
            </div>
          </div>

          <ActionSuite
            label="⚡ Regional Actions"
            dispatchLabel="DISPATCH MOBILE VET UNIT"
            quarantineLabel="ISSUE LOCALIZED QUARANTINE WARNING"
            exportLabel="EXPORT AKIA COMPLIANCE REPORT"
            onDispatch={handleDispatch}
            onQuarantine={handleQuarantineWarning}
            onExport={handleExport}
          />
        </main>

        <aside className="w-80 shrink-0 border-l border-[#1c1f27] bg-[#0a0a0f] p-4 flex flex-col gap-4 overflow-y-auto">
          <HealthIntelligencePanel diseases={intel.diseases} />
          <VeterinaryIntelligencePanel stats={intel.vetStats} />
          <EnvironmentalIntelligencePanel stats={intel.environmental} />
          <PredictiveIntelligencePanel forecast={intel.forecast14Day} />
        </aside>
      </div>

      {showReportModal && (
        <ReportOutbreakModal
          onClose={() => setShowReportModal(false)}
          onSubmit={(regionName) => {
            setShowReportModal(false);
            pushToast(`Outbreak report submitted for ${regionName}.`);
          }}
        />
      )}

      {showQrModal && <ShareQrModal onClose={() => setShowQrModal(false)} />}

      <ToastStack toasts={toasts} />
    </div>
  );
}

interface MapToggleButtonProps {
  icon: typeof MapPin;
  active: boolean;
  onClick: () => void;
  label: string;
}

function MapToggleButton({ icon: Icon, active, onClick, label }: MapToggleButtonProps) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      aria-pressed={active}
      className={`w-9 h-9 rounded-lg flex items-center justify-center border transition-colors ${
        active
          ? 'bg-[#22d3ee]/10 border-[#22d3ee]/40 text-[#22d3ee]'
          : 'bg-[#14161c] border-[#242832] text-[#9ca3af] hover:text-white'
      }`}
    >
      <Icon size={15} />
    </button>
  );
}
