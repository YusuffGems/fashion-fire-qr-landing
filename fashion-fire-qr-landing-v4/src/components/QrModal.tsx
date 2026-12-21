import React, { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, Link2, X } from 'lucide-react';

type EccLevel = 'L' | 'M' | 'Q' | 'H';
type ExportFormat = 'png' | 'jpg';

interface QrModalProps {
  isOpen: boolean;
  brandName: string;
  defaultUrl: string;
  onClose: () => void;
}

const SIZE_PRESETS = [256, 300, 384, 512, 1024] as const;

const ECC_OPTIONS: { value: EccLevel; label: string }[] = [
  { value: 'L', label: 'L (Lowest density)' },
  { value: 'M', label: 'M (Balanced)' },
  { value: 'Q', label: 'Q (Higher)' },
  { value: 'H', label: 'H (Max)' },
];

export const QrModal: React.FC<QrModalProps> = ({
  isOpen,
  brandName,
  defaultUrl,
  onClose,
}) => {
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const svgHostRef = useRef<HTMLDivElement>(null);

  const [qrUrl, setQrUrl] = useState(defaultUrl);
  const [eccLevel, setEccLevel] = useState<EccLevel>('L');
  const [sizePx, setSizePx] = useState<number>(300);
  const [customSizeInput, setCustomSizeInput] = useState<string>('300');
  const [format, setFormat] = useState<ExportFormat>('png');
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setQrUrl(defaultUrl);
    setStatusMsg('');
  }, [defaultUrl, isOpen]);

  if (!isOpen) return null;

  const activeTarget = qrUrl.trim() || defaultUrl;

  const applySize = (next: number) => {
    const clamped = Math.max(128, Math.min(2400, Math.round(next || 300)));
    setSizePx(clamped);
    setCustomSizeInput(String(clamped));
  };

  const handleCustomSizeChange = (raw: string) => {
    setCustomSizeInput(raw);
    const parsed = Number(raw);
    if (!Number.isNaN(parsed) && parsed >= 128 && parsed <= 2400) {
      setSizePx(Math.round(parsed));
    }
  };

  const handleDownloadRaster = () => {
    const sourceCanvas = canvasHostRef.current?.querySelector('canvas');
    if (!sourceCanvas) {
      setStatusMsg('QR canvas not ready yet. Try again.');
      return;
    }

    const outCanvas = document.createElement('canvas');
    outCanvas.width = sizePx;
    outCanvas.height = sizePx;
    const ctx = outCanvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, sizePx, sizePx);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(sourceCanvas, 0, 0, sizePx, sizePx);

    const mime = format === 'jpg' ? 'image/jpeg' : 'image/png';
    const dataUrl = format === 'jpg' ? outCanvas.toDataURL(mime, 0.88) : outCanvas.toDataURL(mime);

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = `fashion-fire-qr-${sizePx}x${sizePx}-${eccLevel.toLowerCase()}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setStatusMsg(`Downloaded ${sizePx}×${sizePx} ${format.toUpperCase()}`);
  };

  const handleDownloadSvg = () => {
    const svg = svgHostRef.current?.querySelector('svg');
    if (!svg) {
      setStatusMsg('SVG not ready yet.');
      return;
    }

    const clone = svg.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('width', String(sizePx));
    clone.setAttribute('height', String(sizePx));

    const xml = new XMLSerializer().serializeToString(clone);
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = `fashion-fire-qr-${sizePx}x${sizePx}-${eccLevel.toLowerCase()}.svg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setStatusMsg(`Downloaded ${sizePx}×${sizePx} SVG`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeTarget);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatusMsg('Could not copy URL automatically.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="relative w-full max-w-md rounded-3xl border border-zinc-800 bg-brand-card p-5 sm:p-6 text-center shadow-2xl max-h-[92dvh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-zinc-400 hover:bg-zinc-800 hover:text-white transition"
          aria-label="Close QR Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <h3 id="qr-modal-title" className="font-display text-xl font-bold text-white">
          {brandName}
        </h3>
        <p className="mt-1 text-xs text-zinc-400">Scan for Links &amp; Offers</p>

        {/* Preview */}
        <div
          ref={svgHostRef}
          className="mx-auto my-4 inline-flex items-center justify-center rounded-2xl bg-white p-3 shadow-inner"
        >
          <QRCodeSVG
            value={activeTarget}
            size={184}
            bgColor="#FFFFFF"
            fgColor="#0E0E10"
            level={eccLevel}
            marginSize={2}
          />
        </div>

        {/* Mounted off-screen (not display:none / sr-only) so canvas always paints */}
        <div
          ref={canvasHostRef}
          aria-hidden="true"
          className="fixed -left-[9999px] top-0 pointer-events-none"
        >
          <QRCodeCanvas
            value={activeTarget}
            size={sizePx}
            bgColor="#FFFFFF"
            fgColor="#0E0E10"
            level={eccLevel}
            marginSize={3}
          />
        </div>

        {/* URL */}
        <div className="mb-3 text-left">
          <label
            htmlFor="qr-target-url"
            className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 mb-1"
          >
            <Link2 className="w-3.5 h-3.5 text-brand-gold" />
            <span>Landing Page URL</span>
          </label>
          <input
            id="qr-target-url"
            type="url"
            value={qrUrl}
            onChange={(e) => setQrUrl(e.target.value)}
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-brand-gold focus:outline-none"
          />
        </div>

        {/* Preferred Size Presets + Custom px */}
        <div className="mb-3 text-left">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-medium text-zinc-400">Preferred Size (px)</span>
            <input
              type="number"
              min={128}
              max={2400}
              value={customSizeInput}
              onChange={(e) => handleCustomSizeChange(e.target.value)}
              onBlur={() => applySize(Number(customSizeInput))}
              aria-label="Custom QR size in pixels"
              className="w-24 rounded-lg border border-zinc-800 bg-zinc-950 px-2 py-1 text-right text-xs text-zinc-100 focus:border-brand-gold focus:outline-none"
            />
          </div>
          <div className="flex flex-wrap gap-1.5">
            {SIZE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => applySize(preset)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition ${
                  sizePx === preset
                    ? 'bg-brand-gold text-black'
                    : 'border border-zinc-800 bg-zinc-950 text-zinc-300 hover:border-zinc-700'
                }`}
              >
                {preset}px
              </button>
            ))}
          </div>
        </div>

        {/* Density & Format */}
        <div className="grid grid-cols-2 gap-2.5 mb-4 text-left">
          <div>
            <label htmlFor="qr-ecc" className="block text-[11px] text-zinc-400 mb-1">
              QR Density
            </label>
            <select
              id="qr-ecc"
              value={eccLevel}
              onChange={(e) => setEccLevel(e.target.value as EccLevel)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-200 focus:border-brand-gold focus:outline-none"
            >
              {ECC_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qr-format" className="block text-[11px] text-zinc-400 mb-1">
              Image Format
            </label>
            <select
              id="qr-format"
              value={format}
              onChange={(e) => setFormat(e.target.value as ExportFormat)}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-200 focus:border-brand-gold focus:outline-none"
            >
              <option value="png">PNG (Sharp)</option>
              <option value="jpg">JPG (Smaller KB)</option>
            </select>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-2.5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-brand-gold/60 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadRaster}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-gold px-2.5 py-2.5 text-xs font-semibold text-black hover:bg-amber-400 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{format.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadSvg}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-brand-gold/50 bg-brand-gold/10 px-2.5 py-2.5 text-xs font-semibold text-brand-gold hover:bg-brand-gold/20 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>SVG</span>
          </button>
        </div>

        {statusMsg && <p className="mt-3 text-[11px] text-emerald-400">{statusMsg}</p>}
      </div>
    </div>
  );
};