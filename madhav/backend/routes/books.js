const express = require('express');
const router = express.Router();
const Book = require('../models/Book');
const mongoose = require('mongoose');

// Create a new book
router.post('/', async (req, res, next) => {
  try {
    const { title, author, genre, price, stock, publishedYear } = req.body;
    if (!title || !author || !genre || price === undefined) {
      return res.status(400).json({ message: 'title, author, genre and price are required' });
    }
    const book = new Book({ title, author, genre, price, stock, publishedYear });
    const saved = await book.save();
    res.status(201).json(saved);
  } catch (err) {
    next(err);
  }
});

// Get all books
router.get('/', async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
});

// Update a book
router.put('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const updates = req.body;
    // prevent setting negative price/stock
    if (updates.price !== undefined && updates.price < 0) {
      return res.status(400).json({ message: 'price must be >= 0' });
    }
    if (updates.stock !== undefined && updates.stock < 0) {
      return res.status(400).json({ message: 'stock must be >= 0' });
    }
    const updated = await Book.findByIdAndUpdate(id, updates, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Book not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// Delete a book
router.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: 'Invalid book id' });
    }
    const deleted = await Book.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
