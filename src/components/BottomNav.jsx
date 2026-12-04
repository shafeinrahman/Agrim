import { NavLink, useLocation } from 'react-router-dom';
import { Handshake, Headphones, Home, Store } from 'lucide-react';
import { pickText, useApp } from '../context/AppContext';
import { STRINGS } from '../i18n/strings';

export function BottomNav() {
  const { lang, role, openHelp } = useApp();
  const { pathname } = useLocation();

  const homePath = role === 'buyer' ? '/market' : '/farmer';
  const isHomeActive = pathname === '/farmer' || (role === 'buyer' && pathname === '/market' && false);
  // Keep Offers highlighted on /market and Home highlighted on /farmer (or /swap) while Home still routes to the chosen role's home.
  const homeHighlighted = pathname === '/farmer' || pathname === '/swap';
  const offersHighlighted = pathname === '/market';
  const dealsHighlighted = pathname === '/deals';

  const homeText = pickText(STRINGS.nav.homeBn, STRINGS.nav.homeEn, lang);
  const offersText = pickText(STRINGS.nav.offersBn, STRINGS.nav.offersEn, lang);
  const dealsText = pickText(STRINGS.nav.dealsBn, STRINGS.nav.dealsEn, lang);
  const helpText = pickText(STRINGS.nav.helpBn, STRINGS.nav.helpEn, lang);

  const getTabClasses = (active) =>
    `min-h-[64px] py-gutter-xs flex flex-col items-center justify-center gap-0.5 transition-colors duration-state-change ease-state-change ${
      active
        ? 'text-on-surface border-t-2 border-outline-bright bg-surface-container-high'
        : 'text-on-surface-muted hover:text-on-surface'
    }`;

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-0 right-0 z-40 bg-surface-container border-t border-outline"
    >
      <div className="max-w-md mx-auto grid grid-cols-4">
        <NavLink
          to={homePath}
          aria-current={homeHighlighted ? 'page' : undefined}
          className={() => getTabClasses(homeHighlighted || isHomeActive)}
        >
          <Home
            className="w-5 h-5"
            strokeWidth={homeHighlighted ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span className={`font-body text-label-sm ${homeHighlighted ? 'text-on-surface' : ''}`}>
            {homeText.primary}
          </span>
          <span
            className={`font-label text-label-sm ${
              homeHighlighted ? 'text-on-surface-variant' : ''
            }`}
          >
            {homeText.secondary}
          </span>
        </NavLink>

        <NavLink
          to="/market"
          aria-current={offersHighlighted ? 'page' : undefined}
          className={() => getTabClasses(offersHighlighted)}
        >
          <Store
            className="w-5 h-5"
            strokeWidth={offersHighlighted ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span className={`font-body text-label-sm ${offersHighlighted ? 'text-on-surface' : ''}`}>
            {offersText.primary}
          </span>
          <span
            className={`font-label text-label-sm ${
              offersHighlighted ? 'text-on-surface-variant' : ''
            }`}
          >
            {offersText.secondary}
          </span>
        </NavLink>

        <NavLink
          to="/deals"
          aria-current={dealsHighlighted ? 'page' : undefined}
          className={() => getTabClasses(dealsHighlighted)}
        >
          <Handshake
            className="w-5 h-5"
            strokeWidth={dealsHighlighted ? 2.4 : 1.9}
            aria-hidden="true"
          />
          <span className={`font-body text-label-sm ${dealsHighlighted ? 'text-on-surface' : ''}`}>
            {dealsText.primary}
          </span>
          <span
            className={`font-label text-label-sm ${
              dealsHighlighted ? 'text-on-surface-variant' : ''
            }`}
          >
            {dealsText.secondary}
          </span>
        </NavLink>

        <button
          type="button"
          onClick={openHelp}
          className="min-h-[64px] py-gutter-xs flex flex-col items-center justify-center gap-0.5 text-on-surface-muted hover:text-on-surface transition-colors duration-state-change ease-state-change"
        >
          <Headphones className="w-5 h-5" strokeWidth={1.9} aria-hidden="true" />
          <span className="font-body text-label-sm">{helpText.primary}</span>
          <span className="font-label text-label-sm">{helpText.secondary}</span>
        </button>
      </div>
    </nav>
  );
}
