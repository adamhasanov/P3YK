import { Tractor, Stethoscope, Landmark } from 'lucide-react';
import type { OperatorRole } from '../../context/AuthContext';

const ROLES: { value: OperatorRole; label: string; icon: typeof Tractor }[] = [
  { value: 'farmer', label: 'FARMER', icon: Tractor },
  { value: 'vet', label: 'VET', icon: Stethoscope },
  { value: 'ministry', label: 'MINISTRY', icon: Landmark },
];

interface RoleSelectorProps {
  value: OperatorRole | null;
  onChange: (role: OperatorRole) => void;
}

export default function RoleSelector({ value, onChange }: RoleSelectorProps) {
  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-2">
        Designated Protocol
      </p>
      <div className="grid grid-cols-3 gap-2">
        {ROLES.map((role) => {
          const Icon = role.icon;
          const active = value === role.value;
          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              className={`flex flex-col items-center justify-center gap-1.5 rounded-xl border py-3 transition-colors ${
                active ? 'border-[#FFD400] bg-[#FFD400]/10' : 'border-[#2a2a2a] bg-[#111111]'
              }`}
            >
              <Icon size={20} className={active ? 'text-[#FFD400]' : 'text-[#9ca3af]'} />
              <span
                className={`text-[10px] font-bold tracking-wide ${
                  active ? 'text-[#FFD400]' : 'text-[#9ca3af]'
                }`}
              >
                {role.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
