import { Link, NavLink } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';
import { tx, STRINGS } from '../i18n/strings';
import { HelpButton } from './HelpButton';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export function Header({ backTo, title, showBrand = true, sticky = true }) {
  const { lang, role } = useApp();
  const homePath = role === 'agency' ? '/agency' : role === 'trader' ? '/trader' : '/farmer';
  const nav = [
    { to: homePath, label: STRINGS.nav.home },
    { to: '/market', label: STRINGS.nav.offers },
    { to: '/trade', label: STRINGS.nav.trade },
    { to: '/prices', label: STRINGS.nav.prices },
    { to: '/deals', label: STRINGS.nav.deals },
    { to: '/help', label: STRINGS.nav.help },
  ];
  return (
    <header className={`${sticky ? 'sticky top-0 z-30' : ''} bg-surface lg:bg-surface/95 lg:backdrop-blur border-b border-outline`}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-2 sm:gap-3 px-3 sm:px-4 py-2.5 sm:py-3">
        {backTo ? (
          <div className="flex items-center gap-3 min-w-0">
            <Link to={backTo} aria-label="Go back" className="min-h-[44px] min-w-[44px] rounded-md bg-surface-container border border-outline flex items-center justify-center text-on-surface hover:border-outline-bright shrink-0">
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </Link>
            {title && <span className="font-semibold text-on-surface truncate">{tx(title, lang)}</span>}
          </div>
        ) : (
          showBrand && (
            <Link to="/" className="flex items-center shrink-0 rounded-md focus-visible:outline-2" aria-label={tx(STRINGS.brand, lang)}>
              <Logo variant="lockup" size={40} />
            </Link>
          )
        )}
        <nav className="hidden lg:flex items-center gap-1 nav-group" aria-label="Main navigation">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className={({ isActive }) => `nav-btn ${isActive ? 'nav-btn-active' : ''}`}>
              {tx(n.label, lang)}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <ThemeToggle />
          <LanguageToggle compact />
          <HelpButton />
        </div>
      </div>
    </header>
  );
}
