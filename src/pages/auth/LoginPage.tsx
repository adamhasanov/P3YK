import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { OperatorRole } from '../../context/AuthContext';
import AuthLayout from './AuthLayout';
import AuthField from './AuthField';
import RoleSelector from './RoleSelector';

interface FieldErrors {
  commLink?: string;
  cipher?: string;
}

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [commLink, setCommLink] = useState('');
  const [cipher, setCipher] = useState('');
  const [role, setRole] = useState<OperatorRole | null>('farmer');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [roleError, setRoleError] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const nextErrors: FieldErrors = {};
    if (!commLink.trim()) nextErrors.commLink = 'Comm link is required.';
    if (cipher.length < 6) nextErrors.cipher = 'Access cipher must be at least 6 characters.';
    setErrors(nextErrors);

    if (!role) {
      setRoleError('Select a designated protocol to continue.');
      return;
    }
    setRoleError('');

    if (Object.keys(nextErrors).length > 0) return;

    login(role, commLink.trim());
    if (role === 'farmer') navigate('/');
    else if (role === 'ministry') navigate('/ministry/dashboard');
    else navigate('/dashboard');
  };

  return (
    <AuthLayout>
      <h1 className="text-2xl font-extrabold text-white leading-tight">Authenticate</h1>
      <p className="text-[#9ca3af] text-xs mt-1.5 mb-6">
        Secure access required for national biosecurity framework.
      </p>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <AuthField
          label="Comm Link (Phone/Email)"
          placeholder="Secure Protocol Address"
          value={commLink}
          onChange={setCommLink}
          error={errors.commLink}
        />
        <AuthField
          label="Access Cipher"
          type="password"
          placeholder="••••••••"
          value={cipher}
          onChange={setCipher}
          error={errors.cipher}
        />

        <div>
          <RoleSelector
            value={role}
            onChange={(r) => {
              setRole(r);
              setRoleError('');
            }}
          />
          {roleError && <p className="text-[11px] text-red-400 mt-2">{roleError}</p>}
        </div>

        <button
          type="submit"
          className="w-full mt-2 flex items-center justify-center gap-2 bg-[#FFD400] text-black font-extrabold rounded-xl py-3.5 text-sm"
        >
          <ShieldCheck size={16} /> AUTHENTICATE
        </button>
      </form>

      <p className="text-center text-xs text-[#9ca3af] mt-4">
        Need clearance?{' '}
        <button
          type="button"
          onClick={() => navigate('/register')}
          className="text-[#FFD400] underline font-semibold"
        >
          Initialize Operator
        </button>
      </p>
    </AuthLayout>
  );
}
