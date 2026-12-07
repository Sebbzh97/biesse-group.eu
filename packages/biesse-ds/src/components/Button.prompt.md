Renders a Biesse Group branded button. Use `variant="solar"` for primary hero-level CTAs (e.g. "Richiedi preventivo gratuito"). Reserve `variant="primary"` for standard page actions. Use `variant="secondary"` or `"ghost"` for cancel or low-emphasis actions. Use `variant="inverse"` on dark navy backgrounds.

```jsx
// Hero CTA — maximum emphasis
<Button variant="solar" size="lg">Richiedi consulenza gratuita</Button>

// Standard action
<Button variant="primary">Scopri come funziona</Button>

// Secondary / destructive-adjacent
<Button variant="secondary">Contattaci</Button>
<Button variant="ghost" size="sm">Annulla</Button>

// On dark background (hero sections, footer CTAs)
<Button variant="inverse" size="lg">Torna alla home</Button>

// With icon
<Button variant="solar" icon={<SunIcon />} iconPosition="left">Ottieni preventivo</Button>

// Full-width in forms/mobile
<Button variant="primary" fullWidth>Invia richiesta</Button>
```

**Variants:** `solar` (gold, high-emphasis), `primary` (navy fill), `secondary` (navy outline), `ghost` (transparent), `solar-ghost` (solar tint), `inverse` (white on dark).
**Sizes:** `sm` (32h), `md` (40h, default), `lg` (48h), `xl` (56h — hero only).
