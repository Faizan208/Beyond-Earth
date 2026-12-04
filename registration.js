(function () {
'use strict';
const form = document.querySelector('#booking-form');
const field = id => document.getElementById(id);
const ids = ['full-name', 'email', 'age', 'preferred-date', 'experience', 'arrangement', 'preferences', 'comments'];
for (const tour of tours) { const option = document.createElement('option'); option.value = tour.id; option.textContent = tour.name; field('experience').append(option); }
function localToday() {
  const now = new Date();
  return now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
}
field('preferred-date').min = localToday();
let incoming = null, receipt = null;
try {
  const raw = new URLSearchParams(location.search).get('plan');
  if (raw) {
    const plan = JSON.parse(raw);
    if (!Array.isArray(plan.items) || !plan.items.length || plan.items.length > tours.length || typeof plan.token !== 'string' || !/^BE-Q-[A-Z0-9]{10}$/.test(plan.token)) throw new Error('Invalid itinerary');
    const seen = new Set(); let subtotal = 0; const rows = [];
    for (const item of plan.items) {
      const tour = tours.find(t => t.id === item.id);
      if (!tour || seen.has(item.id) || !Number.isInteger(item.quantity) || item.quantity < (tour.overnight ? 2 : 1) || item.quantity > Math.min(tour.capacity,7)) throw new Error('Invalid itinerary');
      seen.add(item.id); subtotal += tour.price * item.quantity; rows.push(tour.name + ' × ' + item.quantity);
    }
    const total = subtotal - (rows.length >= 3 ? Math.round(subtotal * 10) / 100 : 0) + 200;
    incoming = {token:plan.token,rows,total,first:plan.items[0].id};
    field('experience').value = incoming.first;
    const panel=field('incoming-plan');panel.replaceChildren();
    for(const row of rows){const p=document.createElement('p');p.textContent=row;panel.append(p);}
    const strong=document.createElement('strong');strong.textContent='PKR '+total.toLocaleString('en-PK',{minimumFractionDigits:2,maximumFractionDigits:2});panel.append(strong);
  }
} catch(error) { console.log('Itinerary unavailable:',error.message); }

function errorFor(id, text) {
  field(id + '-error').textContent = text;
  const controls = field(id) ? [field(id)] : Array.from(form.querySelectorAll('[name="' + id + '"]'));
  for (const control of controls) { control.classList.toggle('invalid', Boolean(text)); if (text) control.setAttribute('aria-invalid', 'true'); else control.removeAttribute('aria-invalid'); }
}
function clearFeedback() { receipt=null; field('booking-token').textContent='';  for (const id of ids) errorFor(id, ''); field('confirmation').hidden = true; field('confirmation-details').replaceChildren(); }
function updateCount() { field('character-count').textContent = field('comments').value.length + ' / 200'; }
function validateRequest() {
  const name = field('full-name').value.trim(), email = field('email').value.trim();
  const rawAge = field('age').value, age = Number(rawAge), date = field('preferred-date').value;
  const tour = tours.find(record => record.id === field('experience').value);
  const arrangement = form.querySelector('[name="arrangement"]:checked');
  const preferences = Array.from(form.querySelectorAll('[name="preferences"]:checked')).map(input => input.value);
  const comments = field('comments').value;
  const errors = {};
  if (!name) errors['full-name'] = 'Enter your full name.';
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = 'Enter a valid email address.';
  if (!rawAge.trim() || !Number.isInteger(age) || age < 16 || age > 65) errors.age = 'Enter a whole-number age between 16 and 65.';
  if (!date || !Number.isFinite(new Date(date + 'T00:00:00').getTime()) || date < localToday()) errors['preferred-date'] = 'Choose today or a future date.';
  if (!tour) errors.experience = 'Select an expedition.';
  if (!arrangement) errors.arrangement = 'Choose a travel arrangement.';
  if (!preferences.length) errors.preferences = 'Select at least one preference.';
  if (comments.length > 200) errors.comments = 'Comments must not exceed 200 characters.';
  return {errors, details: { 'Full name': name, Email: email, Age: String(age), Date: date, Expedition: tour ? tour.name : '', Arrangement: arrangement ? arrangement.value : '', Preferences: preferences.join(', '), Comments: comments || 'None' }};
}
function showSummary(details) {
  const list = field('confirmation-details');
  for (const [label, value] of Object.entries(details)) { const term = document.createElement('dt'), description = document.createElement('dd'); term.textContent = label; description.textContent = value; list.append(term, description); }
  field('confirmation').hidden = false;
  field('confirmation').scrollIntoView({block: 'nearest', behavior: 'auto'});
}
field('comments').addEventListener('input', updateCount);
form.addEventListener('submit', event => {
  event.preventDefault(); clearFeedback();
  const result = validateRequest();
  for (const [id, message] of Object.entries(result.errors)) errorFor(id, message);
  const first = Object.keys(result.errors)[0];
  console.log('[Booking] Validation: ' + Object.keys(result.errors).length + ' error(s).');
  if (first) { (field(first) || form.querySelector('[name="' + first + '"]')).focus(); return; }
  const token=BEReceipts.token('R');
  const details={...result.details};
  if(incoming){details['Quotation token']=incoming.token;details['Selected experiences']=incoming.rows.join('; ');details['Quoted total']='PKR '+incoming.total.toLocaleString('en-PK',{minimumFractionDigits:2,maximumFractionDigits:2});}
  receipt={token,details};field('booking-token').textContent=token;
  showSummary(details);
  alert('Your booking request is ready. Reference: '+token+'\nDownload your receipt to keep a copy.');
});
field('download-booking').addEventListener('click',()=>{if(receipt)BEReceipts.download('Booking request',receipt.token,Object.entries(receipt.details),'Request prepared locally. Not a confirmed reservation.');});
form.addEventListener('reset', () => { clearFeedback(); field('character-count').textContent = '0 / 200'; console.log('[Booking] Form reset.'); });
console.log('[Booking] Form ready.');

})();
