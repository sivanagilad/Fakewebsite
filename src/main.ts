import { cart, money, subtotal, tax, total, SHIPPING_COST } from './cart';

function renderLines(): void {
  const list = document.querySelector<HTMLUListElement>('#summary-lines');
  if (!list) return;

  list.innerHTML = '';
  for (const line of cart) {
    const item = document.createElement('li');
    item.className = 'cart-row';
    item.innerHTML = `
      <div class="cart-row__thumb" aria-hidden="true">${line.name.slice(0, 1)}</div>
      <div class="cart-row__text">
        <p class="cart-row__name">${line.name}</p>
        <p class="cart-row__variant">${line.variant} · Qty ${line.quantity}</p>
      </div>
      <p class="cart-row__price">${money(line.unitPrice * line.quantity)}</p>
    `;
    list.append(item);
  }
}

function renderTotals(): void {
  const totals = document.querySelector<HTMLDListElement>('#summary-totals');
  if (!totals) return;

  const rows: Array<[string, string, string]> = [
    ['Subtotal', money(subtotal(cart)), 'summary-total--subtotal'],
    ['Shipping', money(SHIPPING_COST), 'summary-total--shipping'],
    ['Tax (20%)', money(tax(cart)), 'summary-total--tax'],
    ['Total', money(total(cart)), 'summary-total--grand'],
  ];

  totals.innerHTML = '';
  for (const [label, value, modifier] of rows) {
    const row = document.createElement('div');
    row.className = `summary-total ${modifier}`;
    row.innerHTML = `
      <dt class="summary-total__label">${label}</dt>
      <dd class="summary-total__value">${value}</dd>
    `;
    totals.append(row);
  }
}

renderLines();
renderTotals();
