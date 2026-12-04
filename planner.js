(function () {
'use strict';
// R is the final digit of FA-24-BCS-415.
const R = 5;
const discountRate = (5 + R) / 100;
const serviceCharge = 100 + 20 * R;
const selectedItems = [];
const byId = id => document.getElementById(id);
const money = value => 'PKR ' + value.toLocaleString('en-PK', {minimumFractionDigits: 2, maximumFractionDigits: 2});
function maximumQuantity(tour) { return Math.min(tour.capacity, 2 + R); }
function minimumQuantity(tour) { return tour.overnight ? 2 : 1; }
function validateQuantity(tour, raw) {
  const quantity = Number(raw);
  if (String(raw).trim() === '' || !Number.isInteger(quantity) || quantity < minimumQuantity(tour) || quantity > maximumQuantity(tour)) {
    throw new Error(tour.name + ': choose ' + minimumQuantity(tour) + '–' + maximumQuantity(tour) + ' participants.');
  }
  return quantity;
}
function findSelectedIndex(id) {
  let i = 0;
  while (i < selectedItems.length) {
    if (selectedItems[i].id === id) {
      console.log('[while] Existing item ' + id + ' found at index ' + i);
      return i;
    }
    i++;
  }
  console.log('[while] ' + id + ' not in selected items.');
  return -1;
}
function calculateQuotation(items) {
  let subtotal = 0;
  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    const tour = tours.find(record => record.id === item.id);
    if (!tour) throw new Error('Unknown expedition.');
    subtotal += tour.price * validateQuantity(tour, item.quantity);
  }
  const discount = items.length >= 3 ? Math.round(subtotal * discountRate * 100) / 100 : 0;
  const service = items.length > 0 ? serviceCharge : 0;
  return {subtotal, discount, service, total: Math.round((subtotal - discount + service) * 100) / 100, distinct: items.length};
}
function message(text, error = false) {
  const el = byId('plan-message');
  el.textContent = text;
  el.classList.toggle('error', error);
  el.style.color = error ? '#eaa49a' : '#c5dfb7';
  const notice = byId('catalogue-feedback');
  notice.textContent = text;
  notice.classList.toggle('error', error);
}
function element(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined) el.textContent = text;
  return el;
}
function addItem(tour, raw) {
  try {
    const quantity = validateQuantity(tour, raw);
    const index = findSelectedIndex(tour.id);
    const next = validateQuantity(tour, index === -1 ? quantity : selectedItems[index].quantity + quantity);
    if (index === -1) selectedItems.push({id: tour.id, quantity: next});
    else selectedItems[index].quantity = next;
    renderPlan();
    message(tour.name + ' added to your itinerary.');
    console.log('[Planner] ' + tour.id + ': quantity ' + next + '; distinct items ' + selectedItems.length);
  } catch (error) { message(error.message, true); }
}
function matchingTours(name, category) {
  const term = name.trim().toLowerCase();
  return tours.filter(tour => tour.name.toLowerCase().includes(term) && (!category || tour.category === category));
}
function renderCatalogue() {
  const matches = matchingTours(byId('search').value, byId('category').value);
  const container = byId('catalogue');
  container.replaceChildren();
  byId('catalogue-status').textContent = matches.length ? matches.length + ' expedition(s) available' : 'No matching expeditions. Try another search or restore the list.';
  for (const tour of matches) {
    const card = element('article', 'catalogue-row');
    const number = element('div', 'expedition-number', String(tours.indexOf(tour) + 1).padStart(2, '0'));
    number.setAttribute('aria-hidden', 'true');
    const copy = element('div', 'catalogue-copy');
    copy.append(element('p', 'expedition-category', tour.category), element('h3', '', tour.name), element('p', 'catalogue-description', tour.description), element('span', 'micro', 'Capacity: ' + tour.capacity + (tour.overnight ? ' · Min. 2' : '')));
    const controls = element('div', 'catalogue-controls');
    const label = element('label', 'micro', 'Participants');
    const qty = element('input'); qty.type = 'number'; qty.min = minimumQuantity(tour); qty.max = maximumQuantity(tour); qty.step = 1; qty.value = minimumQuantity(tour); qty.id = 'qty-' + tour.id; label.htmlFor = qty.id;
    const add = element('button', 'app-button', 'Add +'); add.type = 'button'; add.dataset.add = tour.id;
    add.addEventListener('click', () => addItem(tour, qty.value));
    const price = element('div', 'expedition-price');
    price.append(element('strong', 'tour-price', money(tour.price)), element('span', 'price-unit', 'per person'));
    const quantityField = element('div', 'quantity-field'); quantityField.append(label, qty);
    controls.append(quantityField, add);
    card.append(copy, price, controls); container.append(card);
  }
}
function checkBudget(total, raw) {
  if (raw.trim() === '' || !Number.isFinite(Number(raw)) || Number(raw) < 0) return {state: 'error', text: 'Enter a valid budget of PKR 0 or more.'};
  const difference = Math.round((Number(raw) - total) * 100) / 100;
  if (difference > 0) return {state: 'success', text: 'Within budget · ' + money(difference) + ' remaining.'};
  else if (difference === 0) return {state: 'success', text: 'Exactly on budget · PKR 0.00 remaining.'};
  else return {state: 'error', text: 'Over budget · ' + money(-difference) + ' exceeded.'};
}
function updateBudget() {
  const result = checkBudget(calculateQuotation(selectedItems).total, byId('budget').value);
  const output = byId('budget-result');
  output.textContent = result.text;
  output.classList.toggle('error', result.state === 'error');
  output.classList.toggle('success', result.state === 'success');
  const raw = byId('budget').value;
  const total = calculateQuotation(selectedItems).total;
  const valid = raw.trim() !== '' && Number.isFinite(Number(raw)) && Number(raw) >= 0;
  const percent = !valid ? 0 : Number(raw) === 0 ? (total > 0 ? 100 : 0) : Math.min(100, total / Number(raw) * 100);
  const meter = byId('budget-fill');
  meter.style.width = percent + '%';
  meter.classList.toggle('over', valid && Math.round((Number(raw) - total) * 100) < 0);
}
let quoteToken = '';
function renderPlan() {
  quoteToken = selectedItems.length ? BEReceipts.token('Q') : ''; 
  const container = byId('selected-items'); container.replaceChildren();
  if (!selectedItems.length) container.append(element('p', 'empty-plan', 'Your itinerary is empty. Add an expedition to begin.'));
  for (const item of selectedItems) {
    const tour = tours.find(record => record.id === item.id);
    const row = element('div', 'selected-row');
    const info = element('div'); info.append(element('strong', '', tour.name), element('p', 'micro', money(tour.price * item.quantity)));
    const qty = element('input'); qty.type = 'number'; qty.min = minimumQuantity(tour); qty.max = maximumQuantity(tour); qty.step = 1; qty.value = item.quantity; qty.setAttribute('aria-label', 'Participants for ' + tour.name); qty.dataset.update = item.id;
    qty.addEventListener('change', () => {
      try { item.quantity = validateQuantity(tour, qty.value); renderPlan(); message('Quantity updated.'); }
      catch (error) { qty.value = item.quantity; message(error.message, true); }
    });
    const remove = element('button', 'quiet-button', 'Remove'); remove.type = 'button'; remove.dataset.remove = item.id; remove.setAttribute('aria-label', 'Remove ' + tour.name);
    remove.addEventListener('click', () => { selectedItems.splice(findSelectedIndex(item.id), 1); renderPlan(); message(tour.name + ' removed.'); });
    row.append(info, qty, remove); container.append(row);
  }
  const quote = calculateQuotation(selectedItems);
  byId('distinct').textContent = String(quote.distinct);
  byId('desk-count').textContent = String(quote.distinct);
  for (const key of ['subtotal', 'discount', 'service', 'total']) byId(key).textContent = money(quote[key]);
  updateBudget();
  byId('download-quote').disabled = !selectedItems.length;
  byId('book-plan').href = selectedItems.length ? 'registration.html?plan=' + encodeURIComponent(JSON.stringify({items:selectedItems,token:quoteToken})) : 'registration.html';
}
byId('download-quote').addEventListener('click', () => {
  if (!selectedItems.length) return;
  const quote=calculateQuotation(selectedItems);
  const rows=selectedItems.map(item=>{const tour=tours.find(t=>t.id===item.id);return [tour.name+' × '+item.quantity,money(tour.price*item.quantity)];});
  rows.push(['Subtotal',money(quote.subtotal)],['Discount',money(quote.discount)],['Service charge',money(quote.service)],['Total',money(quote.total)]);
  const raw=byId('budget').value; if(raw.trim()!=='' && Number.isFinite(Number(raw)) && Number(raw)>=0){rows.push(['Budget',money(Number(raw))],['Budget status',checkBudget(quote.total,raw).text]);}
  BEReceipts.download('Expedition quotation',quoteToken,rows,'Estimate only. No payment or reservation has been made.');
});
byId('search').addEventListener('input', renderCatalogue);
byId('category').addEventListener('change', renderCatalogue);
byId('restore').addEventListener('click', () => { byId('search').value = ''; byId('category').value = ''; renderCatalogue(); });
byId('budget').addEventListener('input', updateBudget);
byId('clear-plan').addEventListener('click', () => { if (confirm('Clear your entire itinerary?')) { selectedItems.splice(0, selectedItems.length); renderPlan(); message('Itinerary cleared.'); } });
renderCatalogue(); renderPlan();
console.log('[Planner] Ready: ' + tours.length + ' expeditions, discount ' + (discountRate * 100) + '%, service charge PKR ' + serviceCharge);

})();
