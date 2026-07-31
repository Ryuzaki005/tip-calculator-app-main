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
