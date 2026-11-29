import { useNavigate } from 'react-router-dom';
import { Landmark, Stethoscope } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function ComingSoonPage() {
  const { role, operatorName, logout } = useAuth();
  const navigate = useNavigate();

  const roleLabel = role === 'vet' ? 'Veterinary' : role === 'ministry' ? 'Ministry' : 'Operator';
  const Icon = role === 'vet' ? Stethoscope : Landmark;

  const handleSwitchOperator = () => {
    logout();
    navigate('/register');
  };

  return (
    <div className="min-h-screen w-full max-w-[430px] mx-auto bg-[#0a0a0a] flex flex-col items-center justify-center px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] flex items-center justify-center mb-5">
        <Icon size={28} className="text-[#FFD400]" />
      </div>
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#FFD400] mb-2">
        {roleLabel} Console
      </p>
      <h1 className="text-white font-extrabold text-xl mb-2">{roleLabel} Dashboard Coming Soon</h1>
      <p className="text-[#9ca3af] text-sm max-w-[300px] leading-relaxed">
        {operatorName ? `Welcome, ${operatorName}. ` : ''}
        The {roleLabel.toLowerCase()} operator experience is under construction. Check back soon
        for full access.
      </p>
      <button
        onClick={handleSwitchOperator}
        className="mt-8 text-xs text-[#FFD400] underline font-semibold"
      >
        Switch operator credentials
      </button>
    </div>
  );
}
