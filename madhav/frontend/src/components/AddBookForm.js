import React, { useState } from 'react';
import API from '../api';

const initial = { title:'', author:'', genre:'', price:'', stock:0, publishedYear:'' };

export default function AddBookForm({ onAdd }) {
  const [form, setForm] = useState(initial);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.author || !form.genre || form.price === '') {
      return alert('Please fill title, author, genre, and price');
    }
    const payload = { ...form, price: Number(form.price), stock: Number(form.stock), publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined };
    try {
      setSubmitting(true);
      const res = await API.post('/books', payload);
      onAdd(res.data);
      setForm(initial);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Failed to add book');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="row g-2 align-items-end">
      <div className="col-md-3">
        <label className="form-label">Title</label>
        <input name="title" value={form.title} onChange={handleChange} className="form-control"/>
      </div>
      <div className="col-md-2">
        <label className="form-label">Author</label>
        <input name="author" value={form.author} onChange={handleChange} className="form-control"/>
      </div>
      <div className="col-md-2">
        <label className="form-label">Genre</label>
        <input name="genre" value={form.genre} onChange={handleChange} className="form-control"/>
      </div>
      <div className="col-md-1">
        <label className="form-label">Price</label>
        <input name="price" value={form.price} onChange={handleChange} className="form-control" type="number" step="0.01"/>
      </div>
      <div className="col-md-1">
        <label className="form-label">Stock</label>
        <input name="stock" value={form.stock} onChange={handleChange} className="form-control" type="number"/>
      </div>
      <div className="col-md-2">
        <label className="form-label">Published Year</label>
        <input name="publishedYear" value={form.publishedYear} onChange={handleChange} className="form-control" type="number"/>
      </div>
      <div className="col-md-1">
        <button className="btn btn-primary w-100" disabled={submitting} type="submit">Add</button>
      </div>
    </form>
  );
}
