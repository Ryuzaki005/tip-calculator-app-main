# Tip Calculator App — Design Spec

**Date:** 2026-07-31
**Challenge:** Frontend Mentor — Tip Calculator App (Junior)
**Stack:** Vanilla HTML, CSS, JavaScript
**Approach:** Centralized State

---

## Problem

Build a fully functional tip calculator from the bare HTML skeleton in `index.html`. The app calculates tip amount per person and total per person based on bill amount, tip percentage, and number of people. Must match the provided design JPGs and be responsive (desktop + mobile).

---

## Constraints

- No frameworks, no build tools — vanilla HTML/CSS/JS only
- Must match the design in `/design/` folder and `/style-guide.md`
- Mobile: 375px, Desktop: 1440px (responsive between)
- Font: Space Mono 700 from Google Fonts
- All assets already in `/images/` (favicon, icons, logo)

---

## Design Decisions

### Architecture: Centralized State

One `state` object holds `bill`, `tipPercent`, `numPeople`. A single `calculate()` function reads the state and updates all output DOM elements. Event listeners update the state and call `calculate()`.

**Why:** For this project size (~60-80 lines of JS), a central state object makes data flow obvious. No ambiguity about what's stale. Simple to debug. No premature abstraction.

**Alternatives considered:**
- Event-driven with DOM as state: Fragile, harder to extend
- Module pattern with private state: Overkill for single-file vanilla project

---

## HTML Structure

Semantic HTML with accessible form controls:

```
<body>
  <header class="logo">SPLITTER</header>

  <main class="calculator">
    <div class="input-section">
      <!-- Bill input with $ icon -->
      <!-- Tip percentage buttons (fieldset + legend) -->
      <!-- Number of People input with person icon + error message -->
    </div>

    <div class="result-section">
      <!-- Tip Amount /person -->
      <!-- Total /person -->
      <!-- Reset button -->
    </div>
  </main>
</body>
```

### Key HTML Decisions

- `<fieldset>` + `<legend>` for tip button group — correct semantic element for grouped controls
- `data-tip` attribute on buttons stores percentage value — avoids extra classes
- Error message inside field container for CSS show/hide + red border coordination
- `input[type="number"]` with `min`/`step` — native validation as first layer
- Person icon is an inline SVG (already in `/images/icon-person.svg`)

---

## CSS Architecture

### Custom Properties (Design Tokens)

All colors, spacing, typography from style guide become CSS custom properties on `:root`. No magic numbers anywhere.

```css
:root {
  /* Colors - Primary */
  --color-primary: hsl(172, 67%, 45%);
  --color-primary-dark: hsl(172, 67%, 35%);

  /* Colors - Neutral */
  --color-dark: hsl(183, 100%, 15%);
  --color-grey-500: hsl(186, 14%, 43%);
  --color-grey-400: hsl(184, 14%, 56%);
  --color-grey-200: hsl(185, 41%, 84%);
  --color-grey-50: hsl(189, 47%, 97%);
  --color-white: hsl(0, 100%, 100%);
  --color-error: hsl(0, 70%, 55%);

  /* Typography */
  --font-family: 'Space Mono', monospace;
  --font-size-input: 1.5rem;
  --font-size-label: 0.8125rem;
  --font-size-result-value: 2rem;
  --font-size-small: 0.8125rem;

  /* Spacing */
  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  /* Border Radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;

  /* Layout */
  --card-max-width: 57.5rem;
  --input-height: 3rem;
}
```

### File Structure

One CSS file, organized top-to-bottom in dependency order:

```
style.css
├── Reset / Base (box-sizing, margins, body)
├── Custom Properties
├── Typography (font-face, body font)
├── Layout (body centering, calculator card)
├── Components (input fields, tip buttons, result panel)
├── States (active, error, disabled)
└── Media Queries (mobile breakpoint)
```

### Responsive Strategy

- **Base styles:** Desktop layout (side-by-side, two-column card)
- **Single breakpoint** at `max-width: 640px`: Stacked layout, 2-column tip button grid
- No intermediate breakpoints — the card design has no tablet state

### Naming Convention

Flat BEM:

```css
.calculator                /* Block: main card */
.input-section             /* Element: left side */
.result-section            /* Element: right side */
.field                     /* Element: input group */
.field--error              /* Modifier: validation error */
.input-wrapper             /* Element: input container */
.input-icon                /* Element: $ or person icon */
.tip-buttons               /* Element: tip button group */
.tip-buttons__btn          /* Element: individual button */
.tip-buttons__btn--active  /* Modifier: selected tip */
.result-row                /* Element: result display row */
.result-label              /* Element: "Tip Amount" text */
.result-value              /* Element: "$4.27" text */
.reset-btn                 /* Element: reset button */
.reset-btn--active         /* Modifier: enabled state */
```

### Key CSS Details

- Input fields: `text-align: right` for numbers, icon positioned with absolute inside relative wrapper
- Tip buttons: CSS Grid `grid-template-columns: repeat(3, 1fr)` desktop, `repeat(2, 1fr)` mobile
- Error state: `.field--error .input-wrapper` gets `border-color: var(--color-error)`, `.error-msg` toggles `visibility`
- Reset button: Dark by default (muted), bright teal when `--active` class added
- Transitions: `0.2s ease` on border-color, background-color for smooth hover/focus states

---

## JavaScript Architecture

### State

```js
const state = {
  bill: 0,
  tipPercent: 0,
  numPeople: 1,
};
```

### DOM References

Cached once at init, never re-queried:

```js
const dom = {
  billInput: document.getElementById('bill'),
  peopleInput: document.getElementById('people'),
  tipButtons: document.querySelectorAll('[data-tip]'),
  customTipBtn: document.getElementById('custom-tip-btn'),
  peopleField: document.getElementById('people-field'),
  tipAmount: document.getElementById('tip-amount'),
  totalAmount: document.getElementById('total-amount'),
  resetBtn: document.getElementById('reset-btn'),
};
```

### Core Functions

#### calculate()

```js
function calculate() {
  const { bill, tipPercent, numPeople } = state;

  if (numPeople === 0 || tipPercent === 0 || bill === 0) {
    dom.tipAmount.textContent = '$0.00';
    dom.totalAmount.textContent = '$0.00';
    return;
  }

  const tipAmount = (bill * tipPercent / 100) / numPeople;
  const total = (bill + bill * tipPercent / 100) / numPeople;

  dom.tipAmount.textContent = `$${tipAmount.toFixed(2)}`;
  dom.totalAmount.textContent = `$${total.toFixed(2)}`;
}
```

#### validatePeople()

```js
function validatePeople() {
  const value = dom.peopleInput.value;
  if (value === '' || Number(value) === 0) {
    dom.peopleField.classList.add('field--error');
    state.numPeople = 0;
  } else {
    dom.peopleField.classList.remove('field--error');
    state.numPeople = Number(value);
  }
}
```

#### showCustomTipInput()

Dynamically creates an `<input>` to replace the "Custom" button. On Enter or blur, reads the value, stores in state, restores the button.

```js
function showCustomTipInput() {
  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.className = 'tip-buttons__custom-input';

  dom.customTipBtn.replaceWith(input);
  input.focus();

  const commitCustomTip = () => {
    const value = Number(input.value);
    state.tipPercent = isNaN(value) || value < 0 ? 0 : value;
    calculate();
    input.replaceWith(dom.customTipBtn);
  };

  input.addEventListener('blur', commitCustomTip);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') commitCustomTip();
  });
}
```

#### reset()

```js
function reset() {
  state.bill = 0;
  state.tipPercent = 0;
  state.numPeople = 1;

  dom.billInput.value = '';
  dom.peopleInput.value = '1';
  dom.peopleField.classList.remove('field--error');

  // restore custom tip button if swapped
  const customInput = document.querySelector('.tip-buttons__custom-input');
  if (customInput) customInput.replaceWith(dom.customTipBtn);

  calculate();
}
```

### Event Wiring

```js
function init() {
  dom.billInput.addEventListener('input', (e) => {
    state.bill = Number(e.target.value) || 0;
    calculate();
  });

  dom.tipButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tipPercent = Number(btn.dataset.tip);
      calculate();
    });
  });

  dom.customTipBtn.addEventListener('click', showCustomTipInput);

  dom.peopleInput.addEventListener('input', (e) => {
    validatePeople();
    calculate();
  });

  dom.peopleInput.addEventListener('blur', validatePeople);

  dom.resetBtn.addEventListener('click', reset);

  calculate(); // initial render
}

document.addEventListener('DOMContentLoaded', init);
```

### File Structure

One file: `script.js`. ~60-80 lines. No modules — over-engineering for this scope.

```
script.js
├── state object
├── dom references
├── calculate()
├── validatePeople()
├── showCustomTipInput() + commitCustomTip
├── reset()
├── init()
└── DOMContentLoaded → init()
```

---

## Validation Rules

| Input | Rule | Error Display |
|---|---|---|
| Bill | Required, must be >= 0, numeric | No visual error (just shows $0.00) |
| Tip % | Required, must be > 0, numeric | No visual error (just shows $0.00) |
| Number of People | Required, must be >= 1, integer | Red border + "Can't be zero" |
| Custom Tip | Required, must be >= 0, numeric | No visual error (treated as 0 if invalid) |

### Validation Timing

- Bill: On `input` event
- People: On `input` (real-time) + `blur` (catch on tab-away)
- Custom tip: On `blur` + Enter key

---

## Edge Cases

| Scenario | Behavior |
|---|---|
| Bill = 0, tip selected, people > 0 | Show $0.00 |
| Bill > 0, tip = 0 | Show $0.00 |
| Bill > 0, tip > 0, people = 0 | Show $0.00 + error on people field |
| Custom tip = empty on blur | Restore state to 0, show $0.00 |
| Custom tip = negative | Treat as 0 |
| Reset with custom input active | Destroy input, restore button |
| Non-numeric input in number fields | Blocked by `type="number"` + `min`/`step` |

---

## Active States (from design)

1. **Input focus:** Teal/green border on input wrapper
2. **Tip button hover:** Lighter teal background
3. **Tip button selected:** Bright teal background, white text
4. **Custom tip active:** Button replaced by input with teal border
5. **People field error:** Red border, "Can't be zero" text appears
6. **Reset button:** Dark/muted when no values, bright teal when active

---

## Implementation Order

1. HTML — semantic structure with all elements
2. CSS — custom properties, reset, layout, components, responsive
3. JavaScript — state, DOM refs, calculate(), event wiring
4. Validation — people field error state
5. Custom tip — inline replacement behavior
6. Reset — full state + DOM reset
7. Polish — transitions, hover states, active states

---

## Files Modified

- `index.html` — complete rewrite of body content
- `style.css` — new file (or replace existing inline styles)
- `script.js` — new file

## Files Unchanged

- `/images/*` — all assets reused as-is
- `/design/*` — reference only
- `style-guide.md` — reference only
