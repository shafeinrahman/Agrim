import { Bean, Flame, Leaf, Sprout, TreeDeciduous, Wheat } from 'lucide-react';

// New-crop icons are hand-drawn inline SVGs in the same style as the
// lucide icons above: 24×24 viewBox, stroke-only, strokeWidth 2,
// round caps/joins, coloured by currentColor.
//  - raw-jute: a tied bundle of fibre strands.
//  - jute-yarn: a ball of twine with a loose end.
function RawJuteIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M8 3 C7 9 9 15 8 21" />
      <path d="M12 3 C12 9 12 15 12 21" />
      <path d="M16 3 C17 9 15 15 16 21" />
      <path d="M5 8 H19" />
      <path d="M6 21 H18" />
    </svg>
  );
}

function JuteYarnIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11" cy="12" r="8" />
      <path d="M4.5 9.5 C8 11.5 14 11.5 17.5 9.5" />
      <path d="M4.5 14.5 C8 16.5 14 16.5 17.5 14.5" />
      <path d="M18.5 13.5 C20.5 15 20.5 18 19 20" />
    </svg>
  );
}

export function CropIcon({ cropId, className = 'w-6 h-6 text-on-surface' }) {
  switch (cropId) {
    case 'onion': return <Sprout className={className} aria-hidden="true" />;
    case 'rice': case 'wheat': return <Wheat className={className} aria-hidden="true" />;
    case 'jute': return <TreeDeciduous className={className} aria-hidden="true" />;
    case 'raw-jute': return <RawJuteIcon className={className} />;
    case 'jute-yarn': return <JuteYarnIcon className={className} />;
    case 'lentil': return <Bean className={className} aria-hidden="true" />;
    case 'chilli': return <Flame className={className} aria-hidden="true" />;
    case 'tomato': return <Leaf className={className} aria-hidden="true" />;
    case 'potato': default: return <Leaf className={className} aria-hidden="true" />;
  }
}
