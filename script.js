const form = document.querySelector('#sales-form');
const errorMessage = document.querySelector('#error-message');

const fields = {
  psdTarget: document.querySelector('#psd-target'),
  psdActual: document.querySelector('#psd-actual'),
  salesTy: document.querySelector('#sales-ty'),
  salesLy: document.querySelector('#sales-ly'),
  ltoSales: document.querySelector('#lto-sales'),
  totalSales: document.querySelector('#total-sales'),
};

const results = {
  psdAchievement: document.querySelector('#psd-achievement'),
  gap: document.querySelector('#gap'),
  ssg: document.querySelector('#ssg'),
  ltoMix: document.querySelector('#lto-mix'),
};

const formatPercent = (value) => `${value.toFixed(1)}%`;

const getNumber = (field) => Number.parseFloat(field.value);

const showError = (message) => {
  errorMessage.textContent = message;
};

const clearError = () => {
  errorMessage.textContent = '';
};

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const psdTarget = getNumber(fields.psdTarget);
  const psdActual = getNumber(fields.psdActual);
  const salesTy = getNumber(fields.salesTy);
  const salesLy = getNumber(fields.salesLy);
  const ltoSales = getNumber(fields.ltoSales);
  const totalSales = getNumber(fields.totalSales);

  if (psdTarget === 0 || salesLy === 0 || totalSales === 0) {
    showError('PSD Target, Sales LY, and Total Sales must be greater than 0.');
    return;
  }

  clearError();

  const psdAchievement = (psdActual / psdTarget) * 100;
  const gap = 100 - psdAchievement;
  const ssg = ((salesTy - salesLy) / salesLy) * 100;
  const ltoMix = (ltoSales / totalSales) * 100;

  results.psdAchievement.textContent = formatPercent(psdAchievement);
  results.gap.textContent = formatPercent(gap);
  results.ssg.textContent = formatPercent(ssg);
  results.ltoMix.textContent = formatPercent(ltoMix);
});
