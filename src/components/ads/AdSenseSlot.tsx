import React, { useEffect } from 'react';
import { Megaphone, Info } from 'lucide-react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export const ADSENSE_PUBLISHER_ID = 'ca-pub-5903685560300264';

export interface AdSenseSlotProps {
  client?: string;
  slot?: string;
  format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
  responsive?: boolean;
  className?: string;
  label?: string;
  layoutKey?: string;
  showPreview?: boolean;
}

export const AdSenseSlot: React.FC<AdSenseSlotProps> = ({
  client = (import.meta as any).env?.VITE_ADSENSE_PUB_ID || ADSENSE_PUBLISHER_ID,
  slot = '',
  format = 'auto',
  responsive = true,
  className = '',
  label = 'Advertisement',
  layoutKey,
  showPreview = false,
}) => {
  // Only push manual ad units when a real numeric Google AdSense ad-slot ID is configured.
  // Auto Ads continue to run automatically from the verified script in index.html.
  const isValidClient = Boolean(client && /^ca-pub-\d{16}$/.test(client));
  const isValidNumericSlot = Boolean(slot && /^\d{6,16}$/.test(slot));
  const isRealAdSense = isValidClient && isValidNumericSlot;

  useEffect(() => {
    if (isRealAdSense && typeof window !== 'undefined') {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense push error:', err);
      }
    }
  }, [isRealAdSense, slot]);

  if (!isRealAdSense && !showPreview) {
    return null;
  }

  return (
    <div className={`w-full my-6 text-center overflow-hidden ${className}`}>
      <div className="flex items-center justify-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400 mb-1.5">
        <span>{label}</span>
      </div>

      {isRealAdSense ? (
        <ins
          className="adsbygoogle block"
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format={format}
          data-full-width-responsive={responsive ? 'true' : 'false'}
          data-ad-layout-key={layoutKey}
        />
      ) : (
        <div className="w-full py-4 px-6 bg-slate-100/80 hover:bg-slate-100 border border-dashed border-slate-300 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-left transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <Megaphone className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <span>Google AdSense Dedicated Ad Unit</span>
                <span className="bg-amber-100 text-amber-800 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                  Preview Mode
                </span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Publisher ID <code className="font-mono text-indigo-600">{ADSENSE_PUBLISHER_ID}</code> active via Auto Ads. Add numeric Ad Unit IDs after approval.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 shrink-0">
            <Info className="w-3.5 h-3.5" />
            <span>AdSense Ready</span>
          </div>
        </div>
      )}
    </div>
  );
};
