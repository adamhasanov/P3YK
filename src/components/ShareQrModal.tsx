import { useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { X, Copy, Check, Download } from 'lucide-react';

interface ShareQrModalProps {
  onClose: () => void;
}

export default function ShareQrModal({ onClose }: ShareQrModalProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [copied, setCopied] = useState(false);
  const siteUrl = window.location.origin;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable in this context — nothing to fall back to.
    }
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.href = canvas.toDataURL('image/png');
    link.download = 'p3yk-qr-code.png';
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-[250] bg-black/70 flex items-center justify-center px-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-sm bg-[#12151b] border border-[#242832] rounded-2xl p-6"
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white font-extrabold text-base">Scan to Open</h2>
          <button
            onClick={onClose}
            className="text-[#6b7280] hover:text-white"
            aria-label="Close"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-white p-4 rounded-xl">
            <QRCodeCanvas
              ref={canvasRef}
              value={siteUrl}
              size={220}
              level="M"
              marginSize={0}
              bgColor="#FFFFFF"
              fgColor="#000000"
            />
          </div>

          <p className="text-[#9ca3af] text-xs mt-4 text-center break-all">{siteUrl}</p>

          <div className="flex gap-2 w-full mt-5">
            <button
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 border border-[#2a2f3a] text-white text-xs font-bold rounded-xl py-2.5 hover:border-[#FFD400]/40 transition-colors"
            >
              {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              {copied ? 'Copied!' : 'Copy Link'}
            </button>
            <button
              onClick={handleDownload}
              className="flex-1 flex items-center justify-center gap-2 bg-[#FFD400] text-black text-xs font-bold rounded-xl py-2.5"
            >
              <Download size={14} /> Download QR Code
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
