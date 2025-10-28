import React, { useEffect, useState } from 'react';
import AddBookForm from './components/AddBookForm';
import BookList from './components/BookList';
import API from './api';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const res = await API.get('/books');
      setBooks(res.data);
    } catch (err) {
      console.error(err);
      alert('Failed to fetch books');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBooks(); }, []);

  const addBook = (book) => setBooks(prev => [book, ...prev]);
  const updateBook = (book) => setBooks(prev => prev.map(b => b._id === book._id ? book : b));
  const removeBook = (id) => setBooks(prev => prev.filter(b => b._id !== id));

  return (
    <div className="container py-4">
      <h1 className="mb-4">Book Inventory</h1>
      <AddBookForm onAdd={addBook} />
      <hr />
      <BookList books={books} loading={loading} onUpdate={updateBook} onDelete={removeBook} />
    </div>
  );
}

export default App;
