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
  } else {
    const tipAmount = (bill * tipPercent / 100) / numPeople;
    const total = (bill + bill * tipPercent / 100) / numPeople;

    dom.tipAmount.textContent = `$${tipAmount.toFixed(2)}`;
    dom.totalAmount.textContent = `$${total.toFixed(2)}`;
  }

  updateResetButton();
}

function validatePeople() {
  const value = dom.peopleInput.value;
  if (value === '' || Number(value) <= 0) {
    dom.peopleField.classList.add('field--error');
    state.numPeople = 0;
  } else {
    dom.peopleField.classList.remove('field--error');
    state.numPeople = Number(value);
  }
}

function showCustomTipInput() {
  const input = document.createElement('input');
  input.type = 'number';
  input.min = '0';
  input.className = 'tip-buttons__custom-input';

  dom.tipButtons.forEach((b) => b.classList.remove('tip-buttons__btn--active'));

  dom.customTipBtn.replaceWith(input);
  input.focus();

  const commitCustomTip = () => {
    input.removeEventListener('blur', commitCustomTip);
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

function updateResetButton() {
  const hasInput = state.bill > 0 || state.tipPercent > 0 || state.numPeople !== 1;
  dom.resetBtn.disabled = !hasInput;
  dom.resetBtn.classList.toggle('reset-btn--active', hasInput);
}

function init() {
  dom.billInput.addEventListener('input', (e) => {
    state.bill = Number(e.target.value) || 0;
    calculate();
  });

  dom.tipButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.tipPercent = Number(btn.dataset.tip);

      dom.tipButtons.forEach((b) => b.classList.remove('tip-buttons__btn--active'));
      btn.classList.add('tip-buttons__btn--active');

      calculate();
    });
  });

  dom.customTipBtn.addEventListener('click', showCustomTipInput);

  dom.peopleInput.addEventListener('input', () => {
    validatePeople();
    calculate();
  });

  dom.peopleInput.addEventListener('blur', validatePeople);

  dom.resetBtn.addEventListener('click', reset);

  calculate();
}

document.addEventListener('DOMContentLoaded', init);
