Text input with optional label, error/helper text, and leading/trailing icon slots. Use for contact and quote request forms throughout the Biesse Group website.

```jsx
// Basic contact fields
<Input label="Nome e Cognome" placeholder="Mario Rossi" required />
<Input label="Email" type="email" placeholder="mario@esempio.it" required />
<Input label="Telefono" type="tel" placeholder="+39 02 1234567" leadingIcon="📞" />

// With helper text
<Input
  label="Indirizzo dell'immobile"
  placeholder="Via Roma 1, Milano"
  helper="Utilizzato per il sopralluogo gratuito"
/>

// Error state
<Input label="Email" value="" error="Inserisci un indirizzo email valido" />

// Sizes
<Input size="sm" placeholder="Cerca..." />
<Input size="lg" placeholder="Nome completo" label="Nome" />
```

**Sizes:** `sm` (36px h), `md` (44px h, default), `lg` (52px h).
Always pair with a `<Button type="submit">` to complete a form.
