import { BadgeCheck, CheckCircle2, Lock, Truck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';

export function StatusLabel({ status = 'locked', bilingual = false, className = '' }) {
  const { lang } = useApp();

  const configMap = {
    locked: {
      Icon: Lock,
      bn: STRINGS.status.lockedBn,
      en: STRINGS.status.lockedEn,
      border: 'border-outline-bright',
    },
    on_way: {
      Icon: Truck,
      bn: STRINGS.status.onWayBn,
      en: STRINGS.status.onWayEn,
      border: 'border-outline',
    },
    paid: {
      Icon: CheckCircle2,
      bn: STRINGS.status.paidBn,
      en: STRINGS.status.paidEn,
      border: 'border-outline',
    },
    verified: {
      Icon: BadgeCheck,
      bn: STRINGS.marketplace.verifiedBn,
      en: STRINGS.marketplace.verifiedEn,
      border: 'border-outline',
    },
  };

  const cfg = configMap[status] || configMap.locked;
  const { Icon } = cfg;

  const primaryLabel = lang === 'bn' ? cfg.bn : cfg.en;
  const secondaryLabel = lang === 'bn' ? cfg.en : cfg.bn;
  const text = bilingual ? `${primaryLabel} • ${secondaryLabel}` : primaryLabel;

  return (
    <span
      className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-surface-container-high border ${cfg.border} text-on-surface shrink-0 ${className}`}
    >
      <Icon className="w-3.5 h-3.5 text-on-surface shrink-0" aria-hidden="true" />
      <span className="font-label text-label-sm text-on-surface whitespace-nowrap">{text}</span>
    </span>
  );
}
