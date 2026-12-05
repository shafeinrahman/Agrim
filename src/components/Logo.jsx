// ── Agrim logo — Concept 4, “Twin-Leaf A / Price Line” ─────────────────────
// Recreated faithfully from agrim_selected_logo_sheet_concept_4.html.
// Do not redesign: the two leaf paths and the horizontal price line below
// are copied exactly (viewBox 0 0 64 64). The small-size variant uses the
// sheet's own 16px paths (slightly inset leaves, stroke-width 6) so the
// mark stays recognisable at 16px.
// Colour: the mark uses currentColor, so callers colour it with the
// project's own green — `text-primary` is var(--color-primary):
// #15803d in light mode, #22c55e in dark mode (the sheet's #16A34A /
// #22C55E). The wordmark is real text in the fonts already loaded by the
// project, never an image, so the Bangla অগ্রিম never distorts.
// Wordmark text switches with the theme via `text-on-surface`
// (dark ink in light mode, white in dark mode).

const LEAF_LEFT = 'M32 10 C21 22, 15 38, 13 52 C21 44, 27 30, 32 10 Z';
const LEAF_RIGHT = 'M32 10 C43 22, 49 38, 51 52 C43 44, 37 30, 32 10 Z';
// 16px / 24px variant from the sheet — same shapes, inset slightly.
const LEAF_LEFT_SMALL = 'M32 10 C22 22, 16 38, 14 52 C22 44, 28 30, 32 10 Z';
const LEAF_RIGHT_SMALL = 'M32 10 C42 22, 48 38, 50 52 C42 44, 36 30, 32 10 Z';

export function LogoMark({ size = 40, small = false, className = '', title = 'Agrim' }) {
  const left = small ? LEAF_LEFT_SMALL : LEAF_LEFT;
  const right = small ? LEAF_RIGHT_SMALL : LEAF_RIGHT;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      role="img"
      aria-label={title}
    >
      <path d={left} fill="currentColor" />
      <path d={right} fill="currentColor" />
      {small ? (
        <path d="M18 39 H46" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      ) : (
        <path d="M16 39 H48" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
      )}
    </svg>
  );
}

// Single-colour version (e.g. pure black / white / silver UI): same mark,
// colour comes entirely from the caller's text colour.
export function LogoMarkMono({ size = 40, className = '', title = 'Agrim' }) {
  return <LogoMark size={size} small={size <= 24} className={className} title={title} />;
}

/**
 * variant:
 *  - 'symbol'  — the mark alone (green via text-primary by default)
 *  - 'lockup'  — mark + “Agrim” with “অগ্রিম” beneath it (horizontal, as in the sheet)
 *  - 'stacked' — mark above centred “Agrim” / “অগ্রিম”
 *  - 'icon'    — mark in white on a green rounded square (app-icon form, sheet (c))
 * `size` is the mark size in px (lockup/stacked) or the tile size (icon).
 */
export function Logo({ variant = 'lockup', size = 40, className = '', markClassName = '' }) {
  if (variant === 'symbol') {
    return (
      <LogoMark
        size={size}
        small={size <= 24}
        className={`text-primary shrink-0 ${markClassName} ${className}`}
      />
    );
  }

  if (variant === 'icon') {
    const markSize = Math.round(size * 0.62);
    return (
      <span
        className={`inline-flex items-center justify-center rounded-xl bg-primary shrink-0 ${className}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <LogoMark size={markSize} small={markSize <= 24} className={`text-on-primary ${markClassName}`} title="" />
      </span>
    );
  }

  if (variant === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-1.5 ${className}`}>
        <LogoMark size={size} small={size <= 24} className={`text-primary ${markClassName}`} />
        <span className="text-center leading-none">
          <span className="block font-bold text-on-surface" style={{ fontSize: Math.max(13, size * 0.38) }}>Agrim</span>
          <span className="block font-display font-semibold text-on-surface" style={{ fontSize: Math.max(11, size * 0.32) }}>অগ্রিম</span>
        </span>
      </span>
    );
  }

  // 'lockup' (default) — horizontal lockup from the sheet.
  return (
    <span className={`inline-flex items-center gap-2.5 min-w-0 ${className}`}>
      <LogoMark size={size} small={size <= 24} className={`text-primary shrink-0 ${markClassName}`} />
      <span className="leading-none min-w-0">
        <span className="block font-bold text-lg text-on-surface leading-none">Agrim</span>
        <span className="block font-display text-sm font-semibold text-on-surface mt-1 leading-none">অগ্রিম</span>
      </span>
    </span>
  );
}

export default Logo;
