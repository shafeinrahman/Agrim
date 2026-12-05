import { Link, useParams } from 'react-router-dom';
import { Phone, Star, User } from 'lucide-react';
import { profileById } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { formatCurrency, formatUnitQuantity, tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { Card } from '../components/Card';

export function ProfilePage() {
  const { id } = useParams();
  const { lang, contracts } = useApp();
  const profile = profileById(id);
  if (!profile) {
    return (
      <div className="min-h-screen bg-surface text-on-surface">
        <Header backTo="/farmer" title={STRINGS.profile.title} />
        <main className="max-w-2xl mx-auto px-4 pt-10"><Card><p className="text-center text-on-surface-variant">{tx(STRINGS.profile.notFound, lang)}</p></Card></main>
      </div>
    );
  }
  const held = contracts.filter((c) => c.holderId === profile.id);
  const farmed = contracts.filter((c) => c.farmerId === profile.id);
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header backTo="/farmer" title={STRINGS.profile.title} />
      <main className="max-w-2xl mx-auto px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-4">
        <Card className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center shrink-0"><User className="w-8 h-8 text-on-primary" aria-hidden="true" /></div>
            <div>
              <h1 className="font-bold text-xl text-on-surface">{lang === 'bn' ? profile.bn : profile.en}</h1>
              <p className="text-sm text-on-surface-variant">{lang === 'bn' ? profile.typeBn : profile.typeEn} • {lang === 'bn' ? profile.districtBn : profile.districtEn}</p>
              <p className="text-sm text-amber-600 flex items-center gap-1"><Star className="w-4 h-4 fill-current" aria-hidden="true" />{profile.rating} • {profile.deals} {tx(STRINGS.profile.dealsCompleted, lang)}</p>
            </div>
          </div>
          <p className="text-sm text-on-surface-variant">{lang === 'bn' ? profile.bioBn : profile.bioEn}</p>
          <a href={`tel:${profile.phone.replace(/[^+0-9]/g, '')}`} className="min-h-[52px] rounded-lg bg-surface-container-high border border-outline flex items-center justify-center gap-2 font-medium text-on-surface hover:border-outline-bright">
            <Phone className="w-5 h-5" aria-hidden="true" />{tx(STRINGS.profile.contact, lang)}: {profile.phone}
          </a>
        </Card>
        <Card className="flex flex-col gap-2">
          <h2 className="font-bold text-on-surface">{tx(STRINGS.profile.contractsHeld, lang)} ({held.length + farmed.length})</h2>
          {[...held, ...farmed].map((c) => (
            <Link key={c.id} to={`/deal/${c.id}`} className="flex items-center justify-between gap-2 pb-2 border-b border-outline last:border-0 last:pb-0 text-sm hover:text-primary">
              <span className="text-on-surface">{lang === 'bn' ? `${c.cropBn} (${c.varietyBn})` : `${c.cropEn} (${c.varietyEn})`} • {formatUnitQuantity(c.quantityKg, lang)}</span>
              <span className="text-on-surface-variant tabular-nums">{formatCurrency(c.currentPricePerKg, lang)}/kg</span>
            </Link>
          ))}
          {held.length + farmed.length === 0 && <p className="text-sm text-on-surface-variant">—</p>}
        </Card>
      </main>
    </div>
  );
}
