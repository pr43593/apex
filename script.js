const money = n => '₹ ' + Math.round(n).toLocaleString('en-IN');
const $ = id => document.getElementById(id);

// Mobile navigation
document.querySelector('.menu-toggle').addEventListener('click', () => document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => document.getElementById('nav').classList.remove('open')));

// Model filters
document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.model-card').forEach(card => {
    card.style.display = btn.dataset.filter === 'all' || card.dataset.category === btn.dataset.filter ? '' : 'none';
  });
}));

// Studio price estimate
function updateBuild() {
  const total = 24500000 + Number($('wheels').value) + Number($('aero').value);
  $('buildPrice').textContent = total >= 10000000 ? '₹ ' + (total / 10000000).toFixed(2) + ' Cr' : money(total);
  const paint = $('paint').value;
  $('carImage').alt = `APEX GT-R CARBON configured in ${paint}`;
}
['paint','wheels','aero'].forEach(id => $(id).addEventListener('change', updateBuild));
updateBuild();

// EMI calculator
function updateEMI() {
  const price = Number($('vehiclePrice').value);
  const pct = Number($('downPayment').value);
  const years = Number($('tenure').value);
  const annualRate = Number($('rate').value);
  const principal = price * (1 - pct / 100);
  const r = annualRate / 1200;
  const months = years * 12;
  const emi = r === 0 ? principal / months : principal * r * Math.pow(1+r, months) / (Math.pow(1+r, months)-1);
  $('vehiclePriceOut').textContent = money(price);
  $('downPct').textContent = pct + '%';
  $('downOut').textContent = money(price * pct / 100);
  $('tenureOut').textContent = `${years} ${years === 1 ? 'Year' : 'Years'} (${months} Months)`;
  $('rateOut').textContent = annualRate.toFixed(2) + '%';
  $('emi').textContent = money(emi);
  $('principal').textContent = money(principal);
  $('interest').textContent = money(emi * months - principal);
}
['vehiclePrice','downPayment','tenure','rate'].forEach(id => $(id).addEventListener('input', updateEMI));
updateEMI();

// Booking demo modal
const bookingModal = $('bookingModal'), successModal = $('successModal');
document.querySelectorAll('.open-booking').forEach(btn => btn.addEventListener('click', () => {
  bookingModal.classList.add('show'); bookingModal.setAttribute('aria-hidden','false');
}));
document.querySelectorAll('.close-modal').forEach(btn => btn.addEventListener('click', () => {
  bookingModal.classList.remove('show'); bookingModal.setAttribute('aria-hidden','true');
}));
[bookingModal, successModal].forEach(modal => modal.addEventListener('click', e => {
  if (e.target === modal) modal.classList.remove('show');
}));
$('bookingForm').addEventListener('submit', e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target).entries());
  try { localStorage.setItem('apexBookingDemo', JSON.stringify({...data, createdAt:new Date().toISOString()})); } catch(err) {}
  bookingModal.classList.remove('show');
  successModal.classList.add('show');
});
$('doneBtn').addEventListener('click', () => successModal.classList.remove('show'));
