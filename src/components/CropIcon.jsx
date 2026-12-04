import { Leaf, Sprout, TreeDeciduous, Wheat } from 'lucide-react';

export function CropIcon({ cropId, className = 'w-6 h-6 text-on-surface' }) {
  switch (cropId) {
    case 'onion':
      return <Sprout className={className} aria-hidden="true" />;
    case 'rice':
      return <Wheat className={className} aria-hidden="true" />;
    case 'jute':
      return <TreeDeciduous className={className} aria-hidden="true" />;
    case 'potato':
    default:
      return <Leaf className={className} aria-hidden="true" />;
  }
}
