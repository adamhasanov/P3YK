import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Layers, Maximize } from 'lucide-react';
import TopBar from '../../components/ministry/TopBar';
import Sidebar from '../../components/ministry/Sidebar';
import AzerbaijanMap from '../../components/ministry/AzerbaijanMap';
import ActionSuite from '../../components/ministry/ActionSuite';
import GlobalWatchPanel from '../../components/ministry/GlobalWatchPanel';
import EconomicImpactPanel from '../../components/ministry/EconomicImpactPanel';
import MeatImportPanel from '../../components/ministry/MeatImportPanel';
import ReportOutbreakModal from '../../components/ministry/ReportOutbreakModal';
import ComingSoonPanel from '../../components/ministry/ComingSoonPanel';
import ToastStack from '../../components/ministry/ToastStack';
import ShareQrModal from '../../components/ShareQrModal';
import { NAV_ITEMS, REGION_MARKERS } from './mockMinistryData';
import type { MinistryNavKey, ToastMessage } from './types';

let toastId = 0;

export default function MinistryDashboardPage() {
  const navigate = useNavigate();
  const [activeNav, setActiveNav] = useState<MinistryNavKey>('threat-matrix');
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

  const selectedMarker = REGION_MARKERS.find((m) => m.id === selectedMarkerId) ?? null;

  const handleIsolate = (regionId: string, regionName: string) => {
    setQuarantined((prev) => new Set(prev).add(regionId));
    pushToast(`${regionName} marked as Quarantined.`);
  };

  const handleDetails = (regionId: string) => {
    navigate(`/ministry/dashboard/region/${regionId}`);
  };

  const handleDispatch = () => {
    pushToast(`Vet unit dispatched to ${selectedMarker?.name ?? 'nearest priority region'}.`);
  };

  const handleQuarantineAction = () => {
    pushToast('Quarantine protocol issued nationwide.');
  };

  const handleExport = () => {
    pushToast('AKIA report exported.');
  };

  const activeNavMeta = NAV_ITEMS.find((n) => n.key === activeNav);

  return (
    <div className="min-w-[1280px] w-full min-h-screen bg-[#0a0a0f] flex flex-col text-[#e5e7eb]">
      <TopBar />
      <div className="flex flex-1 min-h-0">
        <Sidebar
          active={activeNav}
          onNavChange={setActiveNav}
          onReportOutbreak={() => setShowReportModal(true)}
          onSettingsClick={() => setShowQrModal(true)}
        />

        <main className="flex-1 flex flex-col p-6 gap-4 overflow-y-auto">
          {activeNav === 'threat-matrix' ? (
            <>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-white font-extrabold text-lg tracking-tight">
                    AZERBAIJAN TERRITORY
                  </h1>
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
              />

              <ActionSuite
                onDispatch={handleDispatch}
                onQuarantine={handleQuarantineAction}
                onExport={handleExport}
              />
            </>
          ) : (
            activeNavMeta && <ComingSoonPanel label={activeNavMeta.label} icon={activeNavMeta.icon} />
          )}
        </main>

        <aside className="w-80 shrink-0 border-l border-[#1c1f27] bg-[#0a0a0f] p-4 flex flex-col gap-4 overflow-y-auto">
          <GlobalWatchPanel />
          <EconomicImpactPanel />
          <MeatImportPanel />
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
