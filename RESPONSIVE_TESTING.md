# Responsive Testing Notes

This app was structured specifically around the requested device and orientation requirements.

## Layout behavior

| Width | Expected behavior |
|---:|---|
| 320px | Single-column menu, compact header, sticky category tabs, bottom cart bar |
| 375px | Single-column menu with larger cards, readable modal and cart |
| 430px | Single-column or wider content spacing, order screen has stronger hierarchy |
| 600px | Two-column menu grid, modal becomes centered and wider |
| 768px | Tablet layout, sticky side cart appears, bottom cart bar hides |
| 1024px | Polished laptop layout with wider hero and cart panel |
| 1280px+ | Three-column menu grid and comfortable max-width container |

## Mobile requirements covered

- Single-column layout on phones
- Sticky category navigation
- Horizontally scrollable category tabs
- Bottom cart bar remains reachable
- Item cards use large tap targets
- Customization modal opens as a bottom sheet
- Text sizes use `clamp()` to remain readable
- Buttons use at least 44px tap targets
- Safe-area support is included through `env(safe-area-inset-*)`

## Tablet requirements covered

- Wider layout starts from 600px
- Two-column item cards when space allows
- Sticky side cart from 768px
- Category navigation remains visible

## Desktop requirements covered

- Max-width container prevents over-stretching
- Menu grid expands to three columns at 1280px+
- Sticky cart panel remains visible
- Premium restaurant visual style is maintained

## Landscape requirements covered

- Hero height reduces on short landscape screens
- Category nav remains sticky
- Modals use `max-height` and internal scrolling
- Media is hidden in very short landscape mode to prevent cut-off

## Arabic RTL requirements covered

- `dir="rtl"` is applied to the whole document
- Text, spacing, carts, tabs, summaries, and item details flip correctly
- Arabic menu text is included in `data/menu.json`
