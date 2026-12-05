import { useMemo, useState } from 'react';
import { Check, ChevronDown, Mail, Phone, Send } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';
import { Header } from '../components/Header';
import { Card } from '../components/Card';

export function HelpPage() {
  const { lang } = useApp();
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState([]);
  const [sent, setSent] = useState(false);
  const [openIdx, setOpenIdx] = useState(null);

  const groups = useMemo(() => {
    const map = new Map();
    STRINGS.faq.forEach((f) => {
      const key = lang === 'bn' ? f.groupBn : f.groupEn;
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(f);
    });
    return [...map.entries()];
  }, [lang]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!email.trim() || !subject.trim() || !description.trim()) return;
    setSent(true);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <Header />
      <main className="mx-auto w-full max-w-7xl px-4 pt-6 pb-28 lg:pb-10 flex flex-col gap-6">
        <div>
          <h1 className="font-bold text-2xl text-on-surface">{tx(STRINGS.helpPage.title, lang)}</h1>
          <p className="text-on-surface-variant">{tx(STRINGS.helpPage.titleSub, lang)}</p>
        </div>

        <section className="grid gap-3 sm:grid-cols-2">
          <a href="tel:16200" className="min-h-[72px] rounded-xl bg-primary text-on-primary px-5 flex items-center gap-3 hover:opacity-95">
            <Phone className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span><span className="font-bold block">{tx(STRINGS.help.callShort, lang)}</span><span className="text-sm opacity-90">16200 ({lang === 'bn' ? 'টোল-ফ্রি' : 'Toll-free'})</span></span>
          </a>
          <a href={`mailto:${STRINGS.supportEmail}`} className="min-h-[72px] rounded-xl bg-surface-container border border-outline px-5 flex items-center gap-3 text-on-surface hover:border-outline-bright">
            <Mail className="w-6 h-6 shrink-0" aria-hidden="true" />
            <span><span className="font-bold block">{tx(STRINGS.help.emailShort, lang)}</span><span className="text-sm text-on-surface-variant">{STRINGS.supportEmail}</span></span>
          </a>
        </section>

        <Card className="mx-auto flex w-full max-w-[35rem] flex-col gap-4">
          {sent ? (
            <div className="flex flex-col items-center text-center gap-3 py-8">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center"><Check className="w-8 h-8 text-on-primary" aria-hidden="true" /></div>
              <h2 className="font-bold text-xl text-on-surface">{tx(STRINGS.helpPage.sentTitle, lang)}</h2>
              <p className="text-on-surface-variant max-w-sm">{tx(STRINGS.helpPage.sentBody, lang)}</p>
              <button type="button" onClick={() => { setSent(false); setEmail(''); setSubject(''); setDescription(''); setFiles([]); }} className="text-sm font-medium text-primary underline">{lang === 'bn' ? 'আরেকটি বার্তা পাঠান' : 'Send another message'}</button>
            </div>
          ) : (
            <form onSubmit={handleSend} className="flex flex-col gap-4">
              <h2 className="font-bold text-lg text-on-surface">{lang === 'bn' ? 'আমাদের বার্তা পাঠান' : 'Send us a message'}</h2>
              <label className="flex flex-col gap-1 text-sm font-medium text-on-surface">{tx(STRINGS.helpPage.yourEmail, lang)}
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="min-h-[52px] rounded-lg bg-surface border border-outline px-3 font-normal text-on-surface" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-on-surface">{tx(STRINGS.helpPage.subject, lang)}
                <input type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className="min-h-[52px] rounded-lg bg-surface border border-outline px-3 font-normal text-on-surface" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-on-surface">{tx(STRINGS.helpPage.description, lang)}
                <textarea required rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="rounded-lg bg-surface border border-outline px-3 py-3 font-normal text-on-surface" />
              </label>
              <label className="flex flex-col gap-1 text-sm font-medium text-on-surface">{tx(STRINGS.helpPage.attach, lang)}
                <input type="file" multiple accept="image/*" onChange={(e) => setFiles(Array.from(e.target.files || []))} className="text-sm text-on-surface-variant file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border file:border-outline file:bg-surface-container-high file:text-on-surface" />
              </label>
              {files.length > 0 && (
                <p className="text-sm text-on-surface-variant">{tx(STRINGS.helpPage.attached, lang)}: {files.map((f) => f.name).join(', ')}</p>
              )}
              <button type="submit" className="min-h-[56px] rounded-lg bg-primary text-on-primary font-semibold flex items-center justify-center gap-2 hover:opacity-95">
                <Send className="w-5 h-5" aria-hidden="true" />{tx(STRINGS.helpPage.send, lang)}
              </button>
              <p className="text-xs text-on-surface-muted">{lang === 'bn' ? 'ডেমো: বার্তাটি কোথাও পাঠানো হয় না, শুধু সফল অবস্থা দেখানো হয়।' : 'Demo: the message is not actually sent anywhere; only a success state is shown.'}</p>
            </form>
          )}
        </Card>

        <section className="flex flex-col gap-4">
          <h2 className="font-bold text-xl text-on-surface">{tx(STRINGS.helpPage.faqTitle, lang)}</h2>
          {groups.map(([group, items], gi) => (
            <div key={group} className="flex flex-col gap-2">
              <h3 className="font-semibold text-on-surface">{group}</h3>
              {items.map((f, i) => {
                const idx = `${gi}-${i}`;
                const open = openIdx === idx;
                return (
                  <div key={idx} className="rounded-xl bg-surface-container border border-outline overflow-hidden">
                    <button type="button" aria-expanded={open} onClick={() => setOpenIdx(open ? null : idx)} className="w-full min-h-[56px] px-4 py-3 flex items-center justify-between gap-3 text-left">
                      <span className="font-medium text-on-surface">{lang === 'bn' ? f.qBn : f.qEn}</span>
                      <ChevronDown className={`w-5 h-5 text-on-surface-variant shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
                    </button>
                    {open && <p className="px-4 pb-4 text-sm text-on-surface-variant">{lang === 'bn' ? f.aBn : f.aEn}</p>}
                  </div>
                );
              })}
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
