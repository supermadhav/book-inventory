import React, { useState } from 'react';
import EditBookModal from './EditBookModal';
import DeleteConfirm from './DeleteConfirm';

export default function BookList({ books, loading, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  if (loading) return <div>Loading...</div>;
  if (!books.length) return <div>No books yet.</div>;

  return (
    <>
      <table className="table table-hover">
        <thead>
          <tr>
            <th>Title</th><th>Author</th><th>Genre</th><th>Price</th><th>Stock</th><th>Year</th><th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.map(b => (
            <tr key={b._id}>
              <td>{b.title}</td>
              <td>{b.author}</td>
              <td>{b.genre}</td>
              <td>{b.price}</td>
              <td>{b.stock}</td>
              <td>{b.publishedYear || '-'}</td>
              <td>
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => setEditing(b)}>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => setDeleting(b)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && <EditBookModal book={editing} onClose={() => setEditing(null)} onUpdated={(u)=>{ onUpdate(u); setEditing(null); }} />}

      {deleting && <DeleteConfirm book={deleting} onClose={() => setDeleting(null)} onDeleted={(id)=>{ onDelete(id); setDeleting(null); }} />}
    </>
  );
}
