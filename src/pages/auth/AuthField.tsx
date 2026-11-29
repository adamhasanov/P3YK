interface AuthFieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export default function AuthField({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
}: AuthFieldProps) {
  return (
    <div>
      <label className="block text-[10px] font-bold uppercase tracking-widest text-[#9ca3af] mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full bg-[#111111] border rounded-xl px-3.5 py-3 text-sm text-white placeholder:text-[#4b5563] outline-none transition-colors ${
          error ? 'border-red-500/60' : 'border-[#2a2a2a] focus:border-[#FFD400]/50'
        }`}
      />
      {error && <p className="text-[11px] text-red-400 mt-1">{error}</p>}
    </div>
  );
}
