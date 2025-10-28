# Book Inventory Management System

A full-stack web application for managing book inventory with CRUD operations, built with Node.js, Express, MongoDB, and React.

## Features

- ✅ Add new books with title, author, genre, price, stock, and published year
- ✅ View all books in a clean table format
- ✅ Edit existing book details with modal interface
- ✅ Delete books with confirmation popup
- ✅ Real-time UI updates (no manual refresh needed)
- ✅ MongoDB Atlas integration
- ✅ Responsive Bootstrap styling

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database (Atlas cloud)
- **Mongoose** - ODM for MongoDB
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

### Frontend
- **React.js** - UI library
- **Axios** - HTTP client for API calls
- **Bootstrap** - CSS framework for styling
- **React Hooks** - State management

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB installation
- Git

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd madhav
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create environment file
cp .env.example .env
# Edit .env with your MongoDB connection string:
# MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/book_inventory
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Optional: Create frontend environment file
cp .env.example .env
# Edit if you need to change API URL (default: http://localhost:5000/api)
```

### 4. Run the Application

**Start Backend (Terminal 1):**
```bash
cd backend
npm run dev  # or npm start
```

**Start Frontend (Terminal 2):**
```bash
cd frontend
npm start
```

### 5. Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000/api

## Book Schema

```javascript
{
  title: { type: String, required: true },
  author: { type: String, required: true },
  genre: { type: String, required: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  publishedYear: { type: Number },
  createdAt: { type: Date, default: Date.now }
}
```

## Environment Variables

### Backend (.env)
```
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### Frontend (.env) - Optional
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Usage

1. **Add a Book**: Fill out the form at the top with book details and click "Add"
2. **View Books**: All books are displayed in the table below the form
3. **Edit a Book**: Click the "Edit" button next to any book to modify its details
4. **Delete a Book**: Click the "Delete" button and confirm to remove a book
5. **Real-time Updates**: The UI updates automatically after any operation

## Security Notes

- ⚠️ **Never commit `.env` files** to version control (they're in `.gitignore`)
- 🔒 **Keep MongoDB credentials secure**
- 🛡️ **Use environment variables for sensitive data**

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/books` | Create a new book |
| GET | `/api/books` | Get all books |
| PUT | `/api/books/:id` | Update a book by ID |
| DELETE | `/api/books/:id` | Delete a book by ID |

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Contact

Created by Madhav - feel free to contact me!

---

**Happy coding! 📚✨**
