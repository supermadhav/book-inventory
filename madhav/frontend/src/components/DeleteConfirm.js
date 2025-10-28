import React, { useState } from 'react';
import API from '../api';

export default function DeleteConfirm({ book, onClose, onDeleted }) {
  const [deleting, setDeleting] = useState(false);

  const confirm = async () => {
    try {
      setDeleting(true);
      await API.delete(`/books/${book._id}`);
      onDeleted(book._id);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.message || 'Failed to delete');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="modal-backdrop d-flex justify-content-center align-items-start pt-5">
      <div className="card" style={{width: '480px'}}>
        <div className="card-body">
          <h5 className="card-title">Confirm Delete</h5>
          <p>Are you sure you want to delete <strong>{book.title}</strong> by {book.author}?</p>
        </div>
        <div className="card-footer text-end">
          <button className="btn btn-secondary me-2" onClick={onClose}>Cancel</button>
          <button className="btn btn-danger" disabled={deleting} onClick={confirm}>Delete</button>
        </div>
      </div>
    </div>
  );
}
