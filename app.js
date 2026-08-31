const BOOK_FILES = [
  'data/how-to-win-friends.json',
  'data/design-of-everyday-things.json',
  'data/dont-make-me-think.json',
  'data/phoenix-project.json',
  'data/unicorn-project.json',
];

function dateToIndex(dateStr, count) {
  let hash = 0;
  for (let i = 0; i < dateStr.length; i++) {
    hash = Math.imul(31, hash) + dateStr.charCodeAt(i) | 0;
  }
  return Math.abs(hash) % count;
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

async function loadQuotes() {
  const results = await Promise.all(
    BOOK_FILES.map(f => fetch(f).then(r => r.json()))
  );
  const pool = [];
  for (const data of results) {
    for (const q of data.quotes) {
      pool.push({ ...q, bookTitle: data.book.title, author: data.book.author });
    }
  }
  return pool;
}

async function render() {
  const today = new Date().toISOString().slice(0, 10);
  let pool;

  try {
    pool = await loadQuotes();
  } catch {
    pool = [{
      text: 'The deepest principle in human nature is the craving to be appreciated.',
      author: 'Dale Carnegie',
      bookTitle: 'How to Win Friends and Influence People',
    }];
  }

  const quote = pool[dateToIndex(today, pool.length)];

  document.getElementById('quote-text').textContent = quote.text;
  document.getElementById('quote-attribution').textContent =
    `— ${quote.author} · ${quote.bookTitle}`;
  document.getElementById('quote-date').textContent = formatDate(today);

  document.querySelector('main').classList.add('visible');
}

document.addEventListener('DOMContentLoaded', render);
