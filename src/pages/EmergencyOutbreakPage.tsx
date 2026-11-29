import { TriangleAlert } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';
import { outbreakAlerts } from '../data/mockData';
import type { OutbreakAlert } from '../types';

const SEVERITY_STYLES: Record<OutbreakAlert['severity'], string> = {
  High: 'bg-red-500/15 text-red-400 border border-red-500/30',
  Medium: 'bg-[#FFD400]/15 text-[#FFD400] border border-[#FFD400]/30',
  Low: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
};

export default function EmergencyOutbreakPage() {
  return (
    <PageShell>
      <BackHeader title="Emergency Outbreak Alert" />

      <div className="px-4 mt-2 flex flex-col gap-3">
        {outbreakAlerts.map((alert) => (
          <Card key={alert.id} className="p-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0 mt-0.5">
                  <TriangleAlert size={17} className="text-red-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-white font-bold text-sm">{alert.region}</p>
                  <p className="text-[#9ca3af] text-xs mt-0.5">{alert.disease}</p>
                </div>
              </div>
              <span
                className={`shrink-0 text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full ${SEVERITY_STYLES[alert.severity]}`}
              >
                {alert.severity}
              </span>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#2a2a2a]">
              <span className="text-xs text-[#9ca3af]">{alert.affected} animals affected</span>
              <span className="text-xs text-[#9ca3af]">{alert.reportedAt}</span>
            </div>
          </Card>
        ))}
      </div>
    </PageShell>
  );
}
