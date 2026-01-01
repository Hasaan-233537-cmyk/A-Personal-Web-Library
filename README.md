# ShelfSense Backend

This is the Node.js + Express backend for the ShelfSense smart library system.

Getting started

1. Install dependencies

```bash
cd backend
npm install
```

2. Configure environment

Copy `.env.example` to `.env` and adjust `MONGO_URI` if necessary.

3. Start the server

```bash
npm run dev        # start with nodemon
npm start          # production
```

API endpoints

- `GET /api/books` - list all books
- `POST /api/books` - add a book (JSON body: `{ title, author, isbn, publicationYear }` or `year`)
- `DELETE /api/books/:id` - remove a book by id

The server also mounts the same routes at `/books` for frontend compatibility.
