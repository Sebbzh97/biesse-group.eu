White (or dark/muted) container for any grouped content. Use `accent` for feature and differentiator blocks. Use `interactive` for clickable / navigable cards.

```jsx
// Standard content card
<Card shadow="md">
  <h3>Piano Residenziale</h3>
  <p>Impianto 3–6 kWp, ideale per abitazioni unifamiliari.</p>
</Card>

// Differentiator card with accent
<Card accent="solar" padding="lg">
  <Badge variant="solar-solid">Zero Banche</Badge>
  <h3>Accesso diretto</h3>
  <p>Nessun intermediario. Nessun modulo bancario.</p>
</Card>

// On dark background
<Card variant="dark" padding="lg">
  <h3 style={{ color: 'white' }}>Piano personalizzato</h3>
  <p style={{ color: 'rgba(255,255,255,.65)' }}>Progettazione su misura.</p>
</Card>

// Interactive / navigable
<Card interactive shadow="md" onClick={() => navigate('/soluzione')}>
  <p>Clicca per scoprire →</p>
</Card>

// Muted background card
<Card variant="muted" accent="green">
  <p>Risparmio garantito</p>
</Card>
```

**Variants:** `default` (white), `muted` (navy-50 bg), `dark` (navy-800 bg), `outline` (thicker border).
**Accent:** 3px top border in `navy`, `solar`, or `green`.
