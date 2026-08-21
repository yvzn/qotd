# Quote of the Day

One meaningful quote, displayed each day.

## Structure

```
index.html           Main page, loads app.js and style.css
style.css            Styling (system fonts, dark mode support)
app.js               Date-to-quote logic, JSON loading, rendering
data/
  *.json             Quote collection
```

Zero dependencies. Works offline. Pure static HTML/CSS/JS.

## Running

```bash
python -m http.server 8000
# Open http://localhost:8000
```

Or open `index.html` directly in a browser (may need HTTP server for fetch to work in Chrome).

## Adding Quotes

1. Create new JSON file in `data/` folder:

```json
{
  "book": {
    "id": "unique-slug",
    "title": "Book Title",
    "author": "Author Name",
    "year": 2024
  },
  "quotes": [
    {
      "id": 1,
      "text": "Quote text here.",
      "context": "Optional chapter/part"
    }
  ]
}
```

2. Add file path to `BOOK_FILES` in `app.js`:

```js
const BOOK_FILES = [
  'data/how-to-win-friends.json',
  'data/your-new-book.json',  // Add here
];
```

All quotes from all books pool together. Same date always returns same quote across entire pool.


