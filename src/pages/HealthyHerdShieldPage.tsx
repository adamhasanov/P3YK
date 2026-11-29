import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import PageShell from '../components/PageShell';
import BackHeader from '../components/BackHeader';
import Card from '../components/Card';
import StarRating from '../components/StarRating';

const RECOMMENDATIONS = [
  'Complete FMD vaccination for the 2 remaining unvaccinated animals.',
  'Schedule a follow-up vet visit for Duke (mild lameness reported).',
  'Isolate Wooly until respiratory diagnosis is confirmed.',
  'Update digital passport records ahead of the regional vaccination drive.',
];

export default function HealthyHerdShieldPage() {
  return (
    <PageShell>
      <BackHeader title="Healthy Herd Shield" />

      <div className="px-4 mt-2">
        <Card className="p-6 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-[#FFD400]/10 flex items-center justify-center mb-3">
            <ShieldCheck size={30} className="text-[#FFD400]" />
          </div>
          <p className="text-white font-extrabold text-3xl">4.0</p>
          <div className="mt-2">
            <StarRating value={4} />
          </div>
          <p className="text-[#9ca3af] text-xs mt-3 max-w-[280px]">
            Your herd's overall protection score is strong, based on vaccination coverage, recent
            checkups, and outbreak exposure in your region.
          </p>
        </Card>

        <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mt-6 mb-2 px-1">
          What affects this score
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Card className="p-4">
            <p className="text-white font-bold text-2xl">92%</p>
            <p className="text-[#9ca3af] text-xs mt-1">Vaccination coverage</p>
          </Card>
          <Card className="p-4">
            <p className="text-white font-bold text-2xl">2</p>
            <p className="text-[#9ca3af] text-xs mt-1">Animals under monitoring</p>
          </Card>
        </div>

        <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mt-6 mb-2 px-1">
          Recommendations
        </p>
        <div className="flex flex-col gap-2">
          {RECOMMENDATIONS.map((rec, i) => (
            <Card key={i} className="p-3.5 flex items-start gap-2.5">
              <CheckCircle2 size={16} className="text-[#FFD400] shrink-0 mt-0.5" />
              <p className="text-white text-sm">{rec}</p>
            </Card>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
