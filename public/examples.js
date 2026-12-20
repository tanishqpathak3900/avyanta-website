const examples = [...document.querySelectorAll('.examples details')];
const cards = [
  ['Buyer’s desk', 'Draft purchase order', ['Sales', 'Stock on hand', 'Quantity to review']],
  ['Warehouse', 'Stock and expiry alerts', ['Running low', 'Piling up', 'Close to expiry']],
  ['Owner’s phone', 'Morning report', ['Sales', 'Purchases', 'Stock']],
  ['Staff chat', 'Ask a question', ['Hindi', 'English']],
  ['People and systems', 'Team tools', ['Attendance', 'HR', 'IT monitoring']]
];

function showExample(index) {
  const [label, title, items] = cards[index];
  document.querySelector('#slip-label').textContent = label;
  document.querySelector('#slip-title').textContent = title;
  document.querySelector('#slip-rows').replaceChildren(...items.map(text => {
    const row = document.createElement('span');
    row.textContent = text;
    return row;
  }));
}

examples.forEach((example, index) => {
  example.addEventListener('toggle', () => {
    if (example.open) showExample(index);
  });
});

function openLinkedExample() {
  if (location.hash === '#stock-alerts') {
    const stock = document.getElementById('stock-alerts');
    stock.open = true;
    stock.querySelector('summary').focus({ preventScroll: true });
  }
}

document.querySelector('a[href="#stock-alerts"]').addEventListener('click', () => {
  document.getElementById('stock-alerts').open = true;
});
window.addEventListener('hashchange', openLinkedExample);
openLinkedExample();
