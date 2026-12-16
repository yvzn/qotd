const BOOK_FILES = [
  'data/how-to-win-friends.json',
  'data/design-of-everyday-things.json',
  'data/dont-make-me-think.json',
  'data/phoenix-project.json',
  'data/unicorn-project.json',
];

function dateToIndex(seedStr, count) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = (Math.imul(31, hash) + seedStr.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % count;
}

function formatDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

function previousDate(dateStr) {
  const date = new Date(`${dateStr}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() - 1);
  return date.toISOString().slice(0, 10);
}

async function loadBooks() {
  const results = await Promise.all(
    BOOK_FILES.map(f => fetch(f).then(r => r.json()))
  );

  return results.map(data => ({
    title: data.book.title,
    author: data.book.author,
    quotes: data.quotes
  }));
}

function pickQuoteForDate(books, dateStr) {
  const bookIdx = dateToIndex(`${dateStr}:book`, books.length);
  const book = books[bookIdx];

  const quoteIdx = dateToIndex(`${dateStr}:quote:${book.title}`, book.quotes.length);
  const q = book.quotes[quoteIdx];

  return {
    text: q.text,
    author: q.author || book.author,
    bookTitle: book.title,
  };
}

async function render() {
  const today = new Date().toISOString().slice(0, 10);
  let selectedDate = today;
  let books;

  try {
    books = await loadBooks();
  } catch {
    books = null;
  }

  function showQuote(dateStr) {
    const quote = books
      ? pickQuoteForDate(books, dateStr)
      : {
          text: 'The deepest principle in human nature is the craving to be appreciated.',
          author: 'Dale Carnegie',
          bookTitle: 'How to Win Friends and Influence People',
        };

    document.getElementById('quote-text').textContent = quote.text;
    document.getElementById('quote-attribution').textContent =
      `— ${quote.author} · ${quote.bookTitle}`;
    document.getElementById('quote-date').textContent = formatDate(dateStr);
  }

  document.getElementById('previous-quote').addEventListener('click', () => {
    selectedDate = previousDate(selectedDate);
    showQuote(selectedDate);
  });

  showQuote(selectedDate);

  document.querySelector('main').classList.add('visible');
}

document.addEventListener('DOMContentLoaded', render);
