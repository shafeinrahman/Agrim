import { useApp } from '../context/AppContext';
import { toBanglaDigits } from '../i18n/strings';

export function StepProgress({ step, total = 4 }) {
  const { lang } = useApp();
  const percentage = Math.round((step / total) * 100);

  const stepTextBn = `ধাপ ${toBanglaDigits(step)} / ${toBanglaDigits(total)}`;
  const stepTextEn = `Step ${step} of ${total}`;

  return (
    <section className="flex flex-col gap-gutter-sm" aria-label={stepTextEn}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-base font-semibold leading-relaxed text-on-surface">
          {lang === 'bn' ? stepTextBn : stepTextEn}
        </span>
        <span className="text-sm font-medium leading-relaxed text-on-surface-variant">
          {lang === 'bn' ? stepTextEn : stepTextBn}
        </span>
      </div>
      <div
        className="w-full h-2 rounded-full bg-surface-container-highest overflow-hidden border border-outline"
        role="progressbar"
        aria-valuenow={step}
        aria-valuemin={1}
        aria-valuemax={total}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary-silver to-primary transition-all duration-surface-enter ease-surface-enter"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </section>
  );
}
