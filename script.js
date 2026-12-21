const subtotal = Number(localStorage.getItem('camiyadaCartSubtotal') || 400);
let shippingCost = 0;

const subtotalEl = document.getElementById('summary-subtotal');
const shippingEl = document.getElementById('summary-shipping');
const totalEl = document.getElementById('summary-total');
const btnAmountEl = document.getElementById('btn-amount');
const formEl = document.getElementById('checkout-form');
const confirmBanner = document.getElementById('confirm-banner');
const confirmDetails = document.getElementById('confirm-details');

function updateSummary() {
  const total = subtotal + shippingCost;
  subtotalEl.textContent = `R${subtotal}`;
  shippingEl.textContent = shippingCost === 0 ? 'FREE (R0)' : `R${shippingCost}`;
  totalEl.textContent = `R${total}`;
  btnAmountEl.textContent = `R${total}`;
}

document.querySelectorAll('#shipping-list .choice-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('#shipping-list .choice-card').forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    const radio = card.querySelector('input[type="radio"]');
    radio.checked = true;
    shippingCost = Number(radio.value || 0);
    updateSummary();
  });
});

document.querySelectorAll('#payment-list .choice-card').forEach((card) => {
  card.addEventListener('click', () => {
    document.querySelectorAll('#payment-list .choice-card').forEach((c) => c.classList.remove('active'));
    card.classList.add('active');
    card.querySelector('input[type="radio"]').checked = true;
  });
});

formEl.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('full-name').value.trim() || 'Customer';
  const city = document.getElementById('city').value.trim() || 'South Africa';
  const province = document.getElementById('province').value;
  const payment = document.querySelector('input[name="payment"]:checked')?.value || 'Instant EFT';
  const total = subtotal + shippingCost;

  confirmDetails.textContent = `Thank you, ${name}. Your order of R${total} (${payment}) for delivery to ${city}, ${province} is ready for confirmation.`;
  confirmBanner.classList.add('visible');
  confirmBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

updateSummary();