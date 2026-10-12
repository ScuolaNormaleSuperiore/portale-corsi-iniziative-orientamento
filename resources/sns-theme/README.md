# SNS theme (Bootstrap Italia 2.18.3)

Compila il tema SNS allineato al prototipo layout 2026 (aggiornamento `layout_2026_10_07`) e pubblica gli asset in `public/sns/css/`.

## Prerequisiti

- `resources/bootstrap-italia/` presente (v2.18.3)
- Node.js

## Build

```bash
cd resources/sns-theme
npm install
npm run build
```

Output:

| Sorgente | Destinazione |
|----------|--------------|
| `styles/bootstrap-sns.scss` | `public/sns/css/bootstrap-italia.min.css` |
| `js/bootstrap-bundle.entry.js` | `public/sns/js/bootstrap-italia.bundle.min.js` |
| `css/sns-brand.css` | `public/sns/css/sns-brand.css` |
| `css/sns-legacy-forms.css` | `public/sns/css/sns-legacy-forms.css` |
| `vendor/design-tokens-italia.css` | `public/sns/css/design-tokens-italia.css` |

Dopo modifiche a variabili o patch componenti, rilanciare `npm run build`.
