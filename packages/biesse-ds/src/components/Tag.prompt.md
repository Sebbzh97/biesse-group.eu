Pill label for filters, selections, and categorization. Pass `onRemove` to make it dismissible. Always pill-shaped (border-radius: 999px).

```jsx
// Static labels / categories
<Tag>Fotovoltaico</Tag>
<Tag variant="solar">Offerta speciale</Tag>
<Tag variant="green">Rinnovabile</Tag>
<Tag variant="neutral">Residenziale</Tag>

// Filter UI with removal
<Tag onRemove={() => removeFilter('nord')}>Nord Italia</Tag>
<Tag variant="solar" onRemove={() => removePromo()}>Sconto 10%</Tag>

// Group of tags
<div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
  <Tag>3–6 kWp</Tag>
  <Tag>Residenziale</Tag>
  <Tag variant="solar">Promozione</Tag>
</div>
```

**Variants:** `default` (navy tint), `solar` (gold tint), `green` (green tint), `neutral` (gray).
Unlike Badge, Tag is always pill-shaped and suitable for user-generated labels.
