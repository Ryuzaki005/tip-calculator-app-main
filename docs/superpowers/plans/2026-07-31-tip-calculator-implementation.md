# Tip Calculator App — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully functional, responsive tip calculator matching the Frontend Mentor design.

**Architecture:** Centralized state pattern — one `state` object holds bill/tip/people, a single `calculate()` function reads state and updates DOM. Vanilla HTML/CSS/JS, no frameworks.

**Tech Stack:** HTML5, CSS3 (custom properties, Grid, Flexbox), vanilla JavaScript (ES6+)

## Global Constraints

- No frameworks, no build tools
- Font: Space Mono 700 from Google Fonts
- Colors from `style-guide.md` — use CSS custom properties, no magic numbers
- All assets in `/images/` reused as-is
- Responsive: desktop 1440px, mobile 375px, single breakpoint at 640px
- Flat BEM naming convention for CSS classes

---

## File Structure

| File | Action | Responsibility |
|---|---|---|
| `index.html` | Rewrite body | Semantic HTML structure with form controls |
| `style.css` | Create | All styles — custom properties, reset, layout, components, states, responsive |
| `script.js` | Create | All behavior — state, calculation, events, validation, custom tip, reset |

---

### Task 1: HTML Structure

**Files:**
- Modify: `index.html` (rewrite `<body>` content)

**Produces:** Complete semantic HTML with all form elements, matching the design layout.

- [ ] **Step 1: Replace body content with semantic HTML**

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" sizes="32x32" href="./images/favicon-32x32.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Space+Mono:wght@700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="style.css">
  <title>Frontend Mentor | Tip calculator app</title>
</head>
<body>
  <header>
    <h1 class="logo">SPLI<br>TTER</h1>
  </header>

  <main class="calculator">
    <div class="input-section">
      <div class="field">
        <label for="bill">Bill</label>
        <div class="input-wrapper">
          <span class="input-icon">$</span>
          <input type="number" id="bill" min="0" step="0.01" placeholder="0">
        </div>
      </div>

      <div class="field">
        <fieldset class="tip-buttons">
          <legend>Select Tip %</legend>
          <button type="button" class="tip-buttons__btn" data-tip="5">5%</button>
          <button type="button" class="tip-buttons__btn" data-tip="10">10%</button>
          <button type="button" class="tip-buttons__btn" data-tip="15">15%</button>
          <button type="button" class="tip-buttons__btn" data-tip="25">25%</button>
          <button type="button" class="tip-buttons__btn" data-tip="50">50%</button>
          <button type="button" class="tip-buttons__btn" id="custom-tip-btn">Custom</button>
        </fieldset>
      </div>

      <div class="field" id="people-field">
        <label for="people">Number of People</label>
        <div class="input-wrapper">
          <span class="input-icon">
            <img src="./images/icon-person.svg" alt="" aria-hidden="true">
          </span>
          <input type="number" id="people" min="1" step="1" value="1" placeholder="1">
        </div>
        <span class="error-msg">Can't be zero</span>
      </div>
    </div>

    <div class="result-section">
      <div class="result-row">
        <div class="result-text">
          <span class="result-label">Tip Amount</span>
          <span class="result-sub">/ person</span>
        </div>
        <span class="result-value" id="tip-amount">$0.00</span>
      </div>
      <div class="result-row">
        <div class="result-text">
          <span class="result-label">Total</span>
          <span class="result-sub">/ person</span>
        </div>
        <span class="result-value" id="total-amount">$0.00</span>
      </div>
      <button type="button" id="reset-btn" class="reset-btn" disabled>RESET</button>
    </div>
  </main>

  <script src="script.js"></script>
</body>
</html>
```

- [ ] **Step 2: Verify in browser**

Open `index.html` in a browser. You should see unstyled text content with the correct labels, inputs, buttons, and result values. The page should have the Space Mono font loaded.

- [ ] **Step 3: Commit**

```bash
git add index.html
git commit -m "feat: add semantic HTML structure for tip calculator"
```

---

### Task 2: CSS Foundation

**Files:**
- Create: `style.css`

**Produces:** Custom properties, CSS reset, base typography, and card layout (centering + two-column grid).

- [ ] **Step 1: Write custom properties, reset, and base styles**

```css
/* Custom Properties */
:root {
  --color-primary: hsl(172, 67%, 45%);
  --color-primary-dark: hsl(172, 67%, 35%);
  --color-dark: hsl(183, 100%, 15%);
  --color-grey-500: hsl(186, 14%, 43%);
  --color-grey-400: hsl(184, 14%, 56%);
  --color-grey-200: hsl(185, 41%, 84%);
  --color-grey-50: hsl(189, 47%, 97%);
  --color-white: hsl(0, 100%, 100%);
  --color-error: hsl(0, 70%, 55%);

  --font-family: 'Space Mono', monospace;
  --font-size-input: 1.5rem;
  --font-size-label: 0.8125rem;
  --font-size-result-value: 2rem;
  --font-size-small: 0.8125rem;

  --spacing-sm: 0.5rem;
  --spacing-md: 1rem;
  --spacing-lg: 1.5rem;
  --spacing-xl: 2rem;

  --radius-sm: 0.25rem;
  --radius-md: 0.5rem;
  --radius-lg: 1rem;

  --card-max-width: 57.5rem;
  --input-height: 3rem;
}

/* Reset */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* Base */
body {
  font-family: var(--font-family);
  background-color: var(--color-primary);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: var(--spacing-xl) var(--spacing-md);
}

/* Logo */
.logo {
  font-size: var(--font-size-input);
  letter-spacing: 0.5em;
  color: var(--color-dark);
  text-align: center;
  margin-bottom: var(--spacing-xl);
  line-height: 1.2;
}

/* Calculator Card */
.calculator {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  max-width: var(--card-max-width);
  width: 100%;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-xl);
}
```

- [ ] **Step 2: Verify in browser**

Open `index.html`. You should see:
- Light teal background filling the viewport
- "SPLI TTER" centered at top in dark color
- White card centered with content split into two columns

- [ ] **Step 3: Commit**

```bash
git add style.css
git commit -m "feat: add CSS foundation — custom properties, reset, layout"
```

---

### Task 3: CSS Components

**Files:**
- Modify: `style.css`

**Produces:** Styled input fields, tip buttons, and result panel matching the design.

- [ ] **Step 1: Add input field styles**

```css
/* Input Section */
.input-section {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
}

/* Field */
.field {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm);
  position: relative;
}

.field label,
.tip-buttons legend {
  font-size: var(--font-size-label);
  color: var(--color-grey-500);
  letter-spacing: 0.05em;
}

/* Input Wrapper */
.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  border: 2px solid transparent;
  border-radius: var(--radius-sm);
  background-color: var(--color-grey-50);
  overflow: hidden;
  transition: border-color 0.2s ease;
}

.input-icon {
  position: absolute;
  left: var(--spacing-md);
  color: var(--color-grey-400);
  font-size: var(--font-size-input);
  display: flex;
  align-items: center;
}

.input-icon img {
  width: 1.0625rem;
  height: 1.0625rem;
}

.input-wrapper input {
  width: 100%;
  height: var(--input-height);
  padding: 0 var(--spacing-md);
  padding-left: 2.5rem;
  border: none;
  background: transparent;
  font-family: var(--font-family);
  font-size: var(--font-size-input);
  font-weight: 700;
  color: var(--color-dark);
  text-align: right;
  outline: none;
}

.input-wrapper input::placeholder {
  color: var(--color-grey-400);
}

/* Remove number input spinners */
.input-wrapper input[type="number"]::-webkit-outer-spin-button,
.input-wrapper input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

.input-wrapper input[type="number"] {
  -moz-appearance: textfield;
}

/* Error state */
.error-msg {
  display: none;
  font-size: var(--font-size-small);
  color: var(--color-error);
  position: absolute;
  right: 0;
  top: 0;
}

.field--error .input-wrapper {
  border-color: var(--color-error);
}

.field--error .error-msg {
  display: block;
}
```

- [ ] **Step 2: Add tip button styles**

```css
/* Tip Buttons */
.tip-buttons {
  border: none;
  padding: 0;
  display: contents;
}

.tip-buttons legend {
  margin-bottom: var(--spacing-sm);
}

.tip-buttons {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--spacing-md);
}

.tip-buttons__btn {
  height: 3.0625rem;
  border: none;
  border-radius: var(--radius-sm);
  background-color: var(--color-dark);
  color: var(--color-white);
  font-family: var(--font-family);
  font-size: var(--font-size-input);
  font-weight: 700;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.tip-buttons__btn:hover {
  background-color: var(--color-grey-200);
  color: var(--color-dark);
}

.tip-buttons__btn--active {
  background-color: var(--color-primary);
  color: var(--color-dark);
}

.tip-buttons__btn--active:hover {
  background-color: var(--color-primary-dark);
  color: var(--color-white);
}

/* Custom tip input (replaces button) */
.tip-buttons__custom-input {
  height: 3.0625rem;
  border: none;
  border-radius: var(--radius-sm);
  background-color: var(--color-grey-50);
  color: var(--color-dark);
  font-family: var(--font-family);
  font-size: var(--font-size-input);
  font-weight: 700;
  text-align: right;
  padding: 0 var(--spacing-md);
  outline: none;
  border: 2px solid transparent;
  transition: border-color 0.2s ease;
}

.tip-buttons__custom-input:focus {
  border-color: var(--color-primary);
}
```

- [ ] **Step 3: Add result panel styles**

```css
/* Result Section */
.result-section {
  background-color: var(--color-dark);
  border-radius: var(--radius-md);
  padding: var(--spacing-xl) var(--spacing-lg);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xl);
  height: 100%;
}

.result-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.result-text {
  display: flex;
  flex-direction: column;
}

.result-label {
  font-size: var(--font-size-input);
  color: var(--color-white);
}

.result-sub {
  font-size: var(--font-size-small);
  color: var(--color-grey-400);
}

.result-value {
  font-size: var(--font-size-result-value);
  color: var(--color-primary);
}

/* Reset Button */
.reset-btn {
  margin-top: auto;
  height: 3.0625rem;
  border: none;
  border-radius: var(--radius-sm);
  background-color: var(--color-grey-500);
  color: var(--color-dark);
  font-family: var(--font-family);
  font-size: var(--font-size-input);
  font-weight: 700;
  cursor: pointer;
  letter-spacing: 0.1em;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.reset-btn--active {
  background-color: var(--color-primary);
  color: var(--color-dark);
}

.reset-btn--active:hover {
  background-color: var(--color-primary-dark);
  color: var(--color-white);
}
```

- [ ] **Step 4: Verify in browser**

Open `index.html`. You should see:
- Input fields with grey background, $ icon on left, numbers right-aligned
- Tip buttons in a 3-column grid with dark teal background
- "Custom" button styled same as preset buttons
- Person icon visible in Number of People field
- Right panel: dark teal background, "Tip Amount" and "Total" with $0.00 values in green
- Reset button at bottom of right panel (grey/muted)

- [ ] **Step 5: Commit**

```bash
git add style.css
git commit -m "feat: add CSS components — inputs, tip buttons, result panel"
```

---

### Task 4: CSS States + Responsive

**Files:**
- Modify: `style.css`

**Produces:** Input focus states, hover states, error state, active tip state, and mobile responsive layout.

- [ ] **Step 1: Add focus and hover states**

```css
/* Focus states */
.input-wrapper:focus-within {
  border-color: var(--color-primary);
}

/* Hover on input fields */
.input-wrapper:hover {
  border-color: var(--color-grey-400);
}
```

- [ ] **Step 2: Add mobile responsive styles**

```css
/* Mobile: max-width 640px */
@media (max-width: 640px) {
  body {
    padding: 0;
    justify-content: flex-start;
  }

  .logo {
    margin-top: var(--spacing-xl);
    margin-bottom: var(--spacing-xl);
  }

  .calculator {
    grid-template-columns: 1fr;
    border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    padding: var(--spacing-xl) var(--spacing-md);
    margin-top: auto;
  }

  .tip-buttons {
    grid-template-columns: repeat(2, 1fr);
  }

  .result-section {
    border-radius: var(--radius-lg);
    padding: var(--spacing-lg);
  }
}
```

- [ ] **Step 3: Verify in browser**

Desktop:
- Click into an input field — teal border appears
- Hover over tip buttons — lighter background
- Click a tip button — stays bright teal (active state)
- Number of People with 0 — red border + "Can't be zero" text

Resize to mobile (< 640px):
- Card stacks vertically
- Tip buttons become 2-column grid
- Logo at top, calculator fills width

- [ ] **Step 4: Commit**

```bash
git add style.css
git commit -m "feat: add CSS states and responsive layout"
```

---

### Task 5: JavaScript Core

**Files:**
- Create: `script.js`

**Produces:** State management, DOM references, calculate() function, bill input and tip button events.

- [ ] **Step 1: Write state, DOM refs, and calculate()**

```js
const state = {
  bill: 0,
  tipPercent: 0,
  numPeople: 1,
};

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

- [ ] **Step 2: Wire up bill input and tip button events**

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

  calculate();
}

document.addEventListener('DOMContentLoaded', init);
```

- [ ] **Step 3: Verify in browser**

- Type a bill amount (e.g. 142.55) — nothing happens yet (no tip selected)
- Click a tip button (e.g. 15%) — Tip Amount and Total update
- Change bill — results update in real time
- Click different tip buttons — results change

- [ ] **Step 4: Commit**

```bash
git add script.js
git commit -m "feat: add JS core — state, calculate(), bill and tip events"
```

---

### Task 6: JavaScript Validation, Custom Tip, Reset

**Files:**
- Modify: `script.js`

**Produces:** People field validation, custom tip inline input, reset button, active tip button highlight, reset button activation.

- [ ] **Step 1: Add people validation**

Add to `script.js`:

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

Update `init()` to add people event listeners:

```js
dom.peopleInput.addEventListener('input', () => {
  validatePeople();
  calculate();
});

dom.peopleInput.addEventListener('blur', validatePeople);
```

- [ ] **Step 2: Add custom tip input**

Add to `script.js`:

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

Update `init()`:

```js
dom.customTipBtn.addEventListener('click', showCustomTipInput);
```

- [ ] **Step 3: Add active tip button highlight**

Update the tip button click handler in `init()`:

```js
dom.tipButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    state.tipPercent = Number(btn.dataset.tip);

    dom.tipButtons.forEach((b) => b.classList.remove('tip-buttons__btn--active'));
    btn.classList.add('tip-buttons__btn--active');

    calculate();
  });
});
```

- [ ] **Step 4: Add reset button**

Add to `script.js`:

```js
function reset() {
  state.bill = 0;
  state.tipPercent = 0;
  state.numPeople = 1;

  dom.billInput.value = '';
  dom.peopleInput.value = '1';
  dom.peopleField.classList.remove('field--error');

  const customInput = document.querySelector('.tip-buttons__custom-input');
  if (customInput) customInput.replaceWith(dom.customTipBtn);

  dom.tipButtons.forEach((b) => b.classList.remove('tip-buttons__btn--active'));

  calculate();
}
```

Update `init()`:

```js
dom.resetBtn.addEventListener('click', reset);
```

- [ ] **Step 5: Add reset button activation**

Update `calculate()` to toggle reset button state:

```js
function updateResetButton() {
  const hasInput = state.bill > 0 || state.tipPercent > 0 || state.numPeople !== 1;
  dom.resetBtn.disabled = !hasInput;
  dom.resetBtn.classList.toggle('reset-btn--active', hasInput);
}
```

Call `updateResetButton()` at the end of `calculate()`:

```js
function calculate() {
  const { bill, tipPercent, numPeople } = state;

  if (numPeople === 0 || tipPercent === 0 || bill === 0) {
    dom.tipAmount.textContent = '$0.00';
    dom.totalAmount.textContent = '$0.00';
  } else {
    const tipAmount = (bill * tipPercent / 100) / numPeople;
    const total = (bill + bill * tipPercent / 100) / numPeople;
    dom.tipAmount.textContent = `$${tipAmount.toFixed(2)}`;
    dom.totalAmount.textContent = `$${total.toFixed(2)}`;
  }

  updateResetButton();
}
```

- [ ] **Step 6: Full verification in browser**

Test the complete flow:
1. Type bill: 142.55
2. Click 15% tip — Tip Amount shows $4.27, Total shows $32.79 (for 1 person)
3. Change people to 5 — Tip Amount shows $0.85, Total shows $6.56
4. Click Custom — input replaces button, type 40, press Enter — results update
5. Number of People = 0 — red border, "Can't be zero", results show $0.00
6. Reset button — all fields clear, results return to $0.00
7. Resize to mobile — stacked layout, 2-column tip grid

- [ ] **Step 7: Commit**

```bash
git add script.js
git commit -m "feat: add validation, custom tip, reset, and active states"
```
