// ─── EXACT COLORS EXTRACTED FROM REFERENCE SITE ───────────────────────────
export const tokens = {
  light: {
    // backgrounds — cream/off-white base, section variants
    bg:           '#F5EDE8',   // warm cream (replaces DBM's pink)
    bgSection:    '#EDDFDA',   // slightly deeper cream for alternate sections
    bgCard:       '#FEFAF8',   // pure near-white for cards
    bgDanger:     '#FDE8E8',   // light red tint for alert cards
    
    // typography
    textPrimary:  '#1A0A06',   // near-black (replaces DBM's #4A2B20 brown)
    textMuted:    '#7A4A3A',   // warm muted for captions
    
    // accent — taken directly from DBM's brand red
    accent:       '#E33621',   // DBM red — primary CTA, bold type accent
    accentHover:  '#BF2A18',   // darker red for hover states
    accentSafe:   '#1A8A5A',   // safe green — success, completed states
    accentAmber:  '#E8860A',   // amber — warnings, badges
    
    // decorative
    decorYellow:  '#F9E41E',   // DBM yellow — floating ball accents
    decorCircle:  '#E8D4CE',   // soft pink-brown — large bg circles
    
    // borders
    border:       'rgba(26,10,6,0.10)',
    borderStrong: 'rgba(26,10,6,0.25)',
  },
  dark: {
    bg:           '#0C0908',   // near-black warm
    bgSection:    '#140D0B',   // deep charcoal
    bgCard:       '#1E1410',   // dark card surface
    bgDanger:     '#2A0A08',   // deep red-black for alert cards

    textPrimary:  '#F0EAE7',   // warm off-white
    textMuted:    '#A0887E',   // muted warm for captions
    
    accent:       '#FF4A36',   // brighter red for dark bg
    accentHover:  '#FF6655',
    accentSafe:   '#22C97E',
    accentAmber:  '#F5A030',
    
    decorYellow:  '#F9E41E',   // same yellow — pops on dark
    decorCircle:  '#2A1A14',   // dark reddish-brown for circles
    
    border:       'rgba(240,234,231,0.08)',
    borderStrong: 'rgba(240,234,231,0.20)',
  }
}
