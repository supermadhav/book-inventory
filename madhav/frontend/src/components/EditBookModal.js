import React, { useState } from 'react';
import API from '../api';

export default function EditBookModal({ book, onClose, onUpdated }) {
  const [form, setForm] = useState({ ...book });
  const [saving, setSaving] = useState(false);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSave = async () => {
    if (!form.title || !form.author || !form.genre || form.price === '') {
      return alert('Please fill title, author, genre, and price');
    }
    try {
      setSaving(true);
      const payload = { title: form.title, author: form.author, genre: form.genre, price: Number(form.price), stock: Number(form.stock), publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined };
      const res = await API.put(`/books/${book._id}`, payload);
      onUpdated(res.data);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Failed to update');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="modal-backdrop d-flex justify-content-center align-items-start pt-5">
      <div className="card" style={{width: '700px'}}>
        <div className="card-body">
          <h5 className="card-title">Edit Book</h5>
          <div className="row g-2">
            <div className="col-md-6">
              <label className="form-label">Title</label>
              <input name="title" value={form.title} onChange={handleChange} className="form-control"/>
            </div>
            <div className="col-md-6">
              <label className="form-label">Author</label>
              <input name="author" value={form.author} onChange={handleChange} className="form-control"/>
            </div>
            <div className="col-md-4">
              <label className="form-label">Genre</label>
              <input name="genre" value={form.genre} onChange={handleChange} className="form-control"/>
            </div>
            <div className="col-md-2">
              <label className="form-label">Price</label>
              <input name="price" value={form.price} onChange={handleChange} className="form-control" type="number" step="0.01"/>
            </div>
            <div className="col-md-2">
              <label className="form-label">Stock</label>
              <input name="stock" value={form.stock} onChange={handleChange} className="form-control" type="number"/>
            </div>
            <div className="col-md-4">
              <label className="form-label">Published Year</label>
              <input name="publishedYear" value={form.publishedYear || ''} onChange={handleChange} className="form-control" type="number"/>
            </div>
          </div>
        </div>
        <div className="card-footer text-end">
          <button className="btn btn-secondary me-2" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" disabled={saving} onClick={handleSave}>Save</button>
        </div>
      </div>
    </div>
  );
}
