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
function errorFor(id, text) {
  field(id + '-error').textContent = text;
  const controls = field(id) ? [field(id)] : Array.from(form.querySelectorAll('[name="' + id + '"]'));
  for (const control of controls) { control.classList.toggle('invalid', Boolean(text)); if (text) control.setAttribute('aria-invalid', 'true'); else control.removeAttribute('aria-invalid'); }
}
function clearFeedback() { for (const id of ids) errorFor(id, ''); field('confirmation').hidden = true; field('confirmation-details').replaceChildren(); }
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
  if (first) { (field(first) || form.querySelector('[name="' + first + '"]')).focus(); return; }
  showSummary(result.details);
});
form.addEventListener('reset', () => { clearFeedback(); field('character-count').textContent = '0 / 200'; });

})();
