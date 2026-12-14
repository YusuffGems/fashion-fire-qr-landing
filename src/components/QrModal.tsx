import React, { useEffect, useMemo, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Check, Copy, Download, Link2, X } from 'lucide-react';
import { QrExportService } from '../services/qrExportService';

interface QrModalProps {
  isOpen: boolean;
  brandName: string;
  defaultUrl: string;
  onClose: () => void;
}

export const QrModal: React.FC<QrModalProps> = ({
  isOpen,
  brandName,
  defaultUrl,
  onClose,
}) => {
  const qrWrapperRef = useRef<HTMLDivElement>(null);
  const exportService = useMemo(() => new QrExportService(), []);
  const [qrUrl, setQrUrl] = useState(defaultUrl);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setQrUrl(defaultUrl);
  }, [defaultUrl, isOpen]);

  if (!isOpen) return null;

  const activeQrTarget = qrUrl.trim() || defaultUrl;

  const handleDownload = () => {
    const canvas = qrWrapperRef.current?.querySelector('canvas') ?? null;
    exportService.downloadCanvasAsPng(canvas, 'fashion-fire-qr-code.png');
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
        <p className="mt-1 text-xs text-zinc-400">
          Printable QR pointing to your public landing page
        </p>

        <div
          ref={qrWrapperRef}
          className="mx-auto my-5 inline-flex items-center justify-center rounded-2xl bg-white p-4 shadow-inner"
        >
          <QRCodeCanvas
            value={activeQrTarget}
            size={210}
            bgColor="#FFFFFF"
            fgColor="#0E0E10"
            level="H"
          />
        </div>

        <div className="mb-4 text-left">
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

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:border-brand-gold/60 transition"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied' : 'Copy URL'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-gold px-4 py-2.5 text-xs font-semibold text-black hover:bg-amber-400 transition"
          >
            <Download className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
        </div>
      </div>
    </div>
  );
};
