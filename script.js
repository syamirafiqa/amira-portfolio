// TUKAR maklumat di bawah kepada maklumat sebenar anda
const contacts = [
  { label: 'Email', value: 'syafiqahbasharuddin@gmail.com' },
  { label: 'Phone', value: '018-3249010' },
  { label: 'LinkedIn', value: 'www.linkedin.com/in/amirah-syafiqah-a80673405' },
  { label: 'GitHub', value: 'https://github.com/syamirafiqa/amira-portfolio.git' }
];

const box = document.querySelector('dialog');
const big = box.querySelector('img');
document.querySelectorAll('.shot').forEach(shot => shot.addEventListener('click', () => {
  const img = shot.querySelector('img');
  big.src = img.src;
  big.alt = img.alt;
  box.showModal();
}));
box.addEventListener('click', e => { if (e.target === box) box.close(); });

const filters = document.querySelectorAll('[data-filter]');
filters.forEach(button => button.addEventListener('click', () => {
  const chosen = button.dataset.filter;
  filters.forEach(b => b.setAttribute('aria-pressed', b === button));
  document.querySelectorAll('.card').forEach(card => {
    card.hidden = chosen !== 'all' && !card.dataset.cat.split(' ').includes(chosen);
  });
}));

const menu = document.querySelector('#menu');
const receipt = document.querySelector('#receipt');

contacts.forEach((contact, i) => {
  const label = document.createElement('label');
  label.innerHTML = `<input type="checkbox" value="${i}" checked> ${contact.label}`;
  menu.append(label);
});

function line(text, tag = 'p') {
  const element = document.createElement(tag);
  element.textContent = text;
  receipt.append(element);
}

document.querySelector('#print').addEventListener('click', () => {
  receipt.replaceChildren();
  line('Café Sya', 'h3');
  line(new Date().toLocaleDateString('en-GB'));
  line(`Served to: ${document.querySelector('#guest').value || 'Guest'}`);
  line('', 'hr');
  const picked = menu.querySelectorAll('input:checked');
  picked.forEach(box => {
  const { label, value } = contacts[box.value];
  const link = document.createElement('a');
  link.textContent = value;

  if (label === 'Email') {
    link.href = `mailto:${value}`;
  } else if (label === 'Phone') {
    link.href = `tel:${value.replace(/[^\d+]/g, '')}`;
  } else {
    link.href = value.startsWith('http') ? value : `https://${value}`;
    link.target = '_blank';
    link.rel = 'noopener';
  }

  const row = document.createElement('p');
  row.append(`1x ${label}: `, link);
  receipt.append(row);
});

  if (!picked.length) line('Nothing ordered yet. Tick something from the menu!');
  line('', 'hr');
  line('TOTAL: one new connection');
  const code = document.createElement('div');
  code.className = 'barcode';
  receipt.append(code);
  receipt.hidden = true;
  void receipt.offsetWidth;
  receipt.hidden = false;
});

document.querySelectorAll('[data-move]').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.deck').scrollBy({ left: button.dataset.move * 290, behavior: 'smooth' });
}));

// Details page: #p1, #p2 and so on
function showPage() {
  const page = document.querySelector(`.detail${/^#p\d+$/.test(location.hash) ? location.hash : '#none'}`);
  document.querySelectorAll('main > section').forEach(section => {
    section.hidden = page ? section !== page : section.classList.contains('detail');
  });
  if (page) scrollTo({ top: 0, behavior: 'instant' });
  else if (location.hash) document.querySelector(location.hash)?.scrollIntoView();
}
addEventListener('hashchange', showPage);
showPage();

document.querySelector('.sprig').addEventListener('click', event => {
  const sprig = event.currentTarget;
  sprig.querySelector('span').textContent = sprig.dataset.say;
});