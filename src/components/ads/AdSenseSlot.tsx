import React, { useEffect } from 'react';
import { Megaphone, Info } from 'lucide-react';

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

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
  client = (import.meta as any).env?.VITE_ADSENSE_PUB_ID || (typeof localStorage !== 'undefined' ? localStorage.getItem('adsense_pub_id') : '') || '',
  slot = '1234567890',
  format = 'auto',
  responsive = true,
  className = '',
  label = 'Advertisement',
  layoutKey,
  showPreview = false,
}) => {
  const isRealAdSense = Boolean(client && client.startsWith('ca-pub-') && client !== 'ca-pub-0000000000000000');

  useEffect(() => {
    if (isRealAdSense) {
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (err) {
        console.error('AdSense push error:', err);
      }
    }
  }, [isRealAdSense, slot]);

  // If no active AdSense ID and preview mode is not explicitly enabled, do not render placeholder box
  if (!isRealAdSense && !showPreview) {
    return null;
  }

  return (
    <div className={`w-full my-6 text-center overflow-hidden ${className}`}>
      {/* Explicit Advertisement Header Label (Required by Google AdSense Policies) */}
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
        /* AdSense Preview Slot for Demo / Settings Testing */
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
                Targeted ad placements ready. Configure your Publisher ID (<code className="font-mono text-indigo-600">ca-pub-XXXXXXXXXXXXXXXX</code>) in Settings.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1 text-[11px] font-medium text-slate-500 shrink-0">
            <Info className="w-3.5 h-3.5" />
            <span>AdSense Compliant</span>
          </div>
        </div>
      )}
    </div>
  );
};
