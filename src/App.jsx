import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api/quotes';

function App() {
  const [quotes, setQuotes] = useState([]);
  const [text, setText] = useState('');
  const [author, setAuthor] = useState('');
  const [deleteId, setDeleteId] = useState('');

  async function loadQuotes() {
    const response = await fetch(API_URL);
    const data = await response.json();
    setQuotes(data);
  }

  async function handleCreate(e) {
    e.preventDefault();
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, author }),
    });
    const newQuote = await response.json();
    setQuotes((prev) => [...prev, newQuote]);
    setText('');
    setAuthor('');
  }

  async function handleDelete(e) {
    e.preventDefault();
    const response = await fetch(`${API_URL}/${deleteId}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      setQuotes((prev) => prev.filter((quote) => quote.id !== Number(deleteId)));
      setDeleteId('');
    }
  }

  useEffect(() => {
    loadQuotes();
  }, []);

  return (
    <div style={{ fontFamily: 'sans-serif', maxWidth: '700px', margin: '2rem auto' }}>
      <h1>Quotes App</h1>

      <section>
        <h2>All Quotes</h2>
        <button onClick={loadQuotes}>Load Quotes</button>
        <ul>
          {quotes.map((quote) => (
            <li key={quote.id}>
              “{quote.text}” — {quote.author}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Add a Quote</h2>
        <form onSubmit={handleCreate}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Quote text" />
          <input value={author} onChange={(e) => setAuthor(e.target.value)} placeholder="Author" />
          <button type="submit">Add Quote</button>
        </form>
      </section>

      <section>
        <h2>Delete a Quote</h2>
        <form onSubmit={handleDelete}>
          <input value={deleteId} onChange={(e) => setDeleteId(e.target.value)} placeholder="Quote ID" />
          <button type="submit">Delete</button>
        </form>
      </section>
    </div>
  );
}

export default App;
