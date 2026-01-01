require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Book = require('./models/Book');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shelfsense';

// Middleware
app.use(cors());
app.use(express.json());

// Connect to MongoDB
mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => {
  console.log('Connected to MongoDB');
}).catch((err) => {
  console.error('MongoDB connection error:', err.message || err);
});

// Router for books (mounted at /api/books and /books for compatibility)
const booksRouter = express.Router();

// GET / - list all books
booksRouter.get('/', async (req, res, next) => {
  try {
    const books = await Book.find().sort({ createdAt: -1 });
    res.json(books);
  } catch (err) {
    next(err);
  }
});

// POST / - create a book
booksRouter.post('/', async (req, res, next) => {
  try {
    const { title, author, isbn, publicationYear, year } = req.body;
    if (!title || !author) {
      return res.status(400).json({ message: 'title and author are required' });
    }
    const pYear = publicationYear ?? year ?? null;
    const book = new Book({ title, author, isbn, year: pYear });
    await book.save();
    res.status(201).json(book);
  } catch (err) {
    next(err);
  }
});

// DELETE /:id - remove a book by id
booksRouter.delete('/:id', async (req, res, next) => {
  try {
    const { id } = req.params;
    const removed = await Book.findByIdAndDelete(id);
    if (!removed) return res.status(404).json({ message: 'Book not found' });
    res.json({ message: 'Book removed', id });
  } catch (err) {
    next(err);
  }
});

app.use('/api/books', booksRouter);
app.use('/books', booksRouter); // compatibility with frontend calls

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'ShelfSense backend running' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: err.message || 'Server error' });
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
