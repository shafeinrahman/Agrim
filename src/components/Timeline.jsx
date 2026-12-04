import { Banknote, CheckCircle2, ShieldCheck, Truck } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { formatCurrency } from '../i18n/strings';

export function Timeline({ totalAmount = 50000, currentStep = 2 }) {
  const { lang } = useApp();
  const deposit = Math.round(totalAmount * 0.2);

  const steps = [
    {
      step: 1,
      Icon: Banknote,
      bnTitle: '১. জমা দেওয়া হয়েছে',
      enTitle: '1. Deposit paid',
      bnSub: `২০% অগ্রিম জমা (${formatCurrency(deposit, 'bn')})`,
      enSub: `Deposit paid (20% = ${formatCurrency(deposit, 'en')})`,
    },
    {
      step: 2,
      Icon: ShieldCheck,
      bnTitle: '২. নিরাপদে রাখা আছে',
      enTitle: '2. Held safely by Agrim',
      bnSub: 'অগ্রিমের তত্ত্বাবধানে নিরাপদে রাখা আছে',
      enSub: 'Held safely by Agrim',
    },
    {
      step: 3,
      Icon: Truck,
      bnTitle: '৩. ডেলিভারি সম্পন্ন',
      enTitle: '3. Delivered & checked',
      bnSub: 'ফসল পৌঁছে দিয়ে যাচাই সম্পন্ন',
      enSub: 'Delivered & checked',
    },
    {
      step: 4,
      Icon: CheckCircle2,
      bnTitle: '৪. টাকা পরিশোধ',
      enTitle: '4. Payment released to farmer',
      bnSub: 'চাষির হাতে বাকি টাকা পরিশোধ',
      enSub: 'Payment released to farmer',
    },
  ];

  return (
    <div className="rounded-lg bg-surface-container border border-outline p-gutter-lg flex flex-col gap-gutter-md">
      {steps.map((item, index) => {
        const isDone = item.step < currentStep;
        const isCurrent = item.step === currentStep;
        const { Icon } = item;
        const title = pickText(item.bnTitle, item.enTitle, lang);
        const subtitle = lang === 'bn' ? item.enSub : item.bnSub;

        return (
          <div key={item.step} className="flex flex-col gap-gutter-md">
            <div className="flex items-start gap-gutter-md">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                  isDone
                    ? 'bg-gradient-to-b from-primary to-primary-silver text-on-primary'
                    : isCurrent
                      ? 'bg-surface-container-high border border-outline-bright text-on-surface'
                      : 'bg-surface-container-high border border-outline text-on-surface-variant'
                }`}
              >
                <Icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-title text-title-md text-on-surface">{title.primary}</p>
                <p className="font-label text-label-md text-on-surface-variant">{subtitle}</p>
              </div>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`ml-5 h-4 border-l ${
                  isDone ? 'border-outline-bright' : 'border-outline'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
