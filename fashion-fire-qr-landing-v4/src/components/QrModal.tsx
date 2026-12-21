import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Check, Copy, Download, Link2, X } from 'lucide-react';
import { QrExportService } from '../services/qrExportService';

type EccLevel = 'L' | 'M' | 'Q' | 'H';

interface QrModalProps {
  isOpen: boolean;
  brandName: string;
  defaultUrl: string;
  onClose: () => void;
}

const ECC_OPTIONS: { value: EccLevel; label: string }[] = [
  { value: 'L', label: 'L (Lightest)' },
  { value: 'M', label: 'M (Balanced)' },
  { value: 'Q', label: 'Q (Strong)' },
  { value: 'H', label: 'H (Max)' },
];

const EXPORT_SIZES = [512, 1024, 1500] as const;

export const QrModal: React.FC<QrModalProps> = ({
  isOpen,
  brandName,
  defaultUrl,
  onClose,
}) => {
  const exportCanvasRef = useRef<HTMLDivElement>(null);
  const exportSvgRef = useRef<HTMLDivElement>(null);
  const exportService = useMemo(() => new QrExportService(), []);

  const [qrUrl, setQrUrl] = useState(defaultUrl);
  const [eccLevel, setEccLevel] = useState<EccLevel>('M');
  const [exportSize, setExportSize] = useState<number>(1024);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setQrUrl(defaultUrl);
  }, [defaultUrl, isOpen]);

  if (!isOpen) return null;

  const activeQrTarget = qrUrl.trim() || defaultUrl;

  const handleDownloadPng = () => {
    const canvas = exportCanvasRef.current?.querySelector('canvas') ?? null;
    exportService.downloadCanvasAsPng(
      canvas,
      `fashion-fire-qr-${eccLevel.toLowerCase()}-${exportSize}px.png`
    );
  };

  const handleDownloadSvg = () => {
    const svg = exportSvgRef.current?.querySelector('svg');
    if (!svg) return;
    const serializer = new XMLSerializer();
    const source = serializer.serializeToString(svg);
    const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `fashion-fire-qr-${eccLevel.toLowerCase()}.svg`;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    const ok = await exportService.copyTextToClipboard(activeQrTarget);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div className="relative w-full max-w-sm rounded-3xl border border-zinc-800 bg-brand-card p-6 text-center shadow-2xl">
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

        {/* Crisp preview */}
        <div className="mx-auto my-4 inline-flex items-center justify-center rounded-2xl bg-white p-3.5 shadow-inner">
          <QRCodeSVG
            value={activeQrTarget}
            size={196}
            bgColor="#FFFFFF"
            fgColor="#0E0E10"
            level={eccLevel}
            marginSize={2}
          />
        </div>

        {/* Hidden high-DPI canvas & vector SVG for export */}
        <div className="sr-only" aria-hidden="true">
          <div ref={exportCanvasRef}>
            <QRCodeCanvas
              value={activeQrTarget}
              size={exportSize}
              bgColor="#FFFFFF"
              fgColor="#0E0E10"
              level={eccLevel}
              marginSize={4}
            />
          </div>
          <div ref={exportSvgRef}>
            <QRCodeSVG
              value={activeQrTarget}
              size={exportSize}
              bgColor="#FFFFFF"
              fgColor="#0E0E10"
              level={eccLevel}
              marginSize={4}
            />
          </div>
        </div>

        <div className="mb-3 text-left">
          <label
            htmlFor="qr-target-url"
            className="flex items-center gap-1.5 text-[11px] font-medium text-zinc-400 mb-1"
          >
            <Link2 className="w-3.5 h-3.5 text-brand-gold" />
            <span>Deployed Landing Page URL</span>
          </label>
          <input
            id="qr-target-url"
            type="url"
            value={qrUrl}
            onChange={(e) => setQrUrl(e.target.value)}
            placeholder="https://fashionfire.vercel.app"
            className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs text-zinc-200 focus:border-brand-gold focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2.5 mb-4 text-left">
          <div>
            <label htmlFor="qr-ecc" className="block text-[11px] text-zinc-400 mb-1">
              Density (ECC)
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
            <label htmlFor="qr-size" className="block text-[11px] text-zinc-400 mb-1">
              PNG Export Size
            </label>
            <select
              id="qr-size"
              value={exportSize}
              onChange={(e) => setExportSize(Number(e.target.value))}
              className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-2.5 py-2 text-xs text-zinc-200 focus:border-brand-gold focus:outline-none"
            >
              {EXPORT_SIZES.map((px) => (
                <option key={px} value={px}>
                  {px} × {px} px
                </option>
              ))}
            </select>
          </div>
        </div>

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
            onClick={handleDownloadPng}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-gold px-2.5 py-2.5 text-xs font-semibold text-black hover:bg-amber-400 transition"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PNG</span>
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
      </div>
    </div>
  );
};