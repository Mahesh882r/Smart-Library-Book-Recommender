# 📚 Smart Library Book Recommender

A full-stack web application for managing library operations with an integrated book recommendation system.

---

## 🚀 Features

* 🔐 User Authentication (JWT-based)
* 📚 Book Management (Add, View, Search)
* 🔄 Borrow & Return System
* 📊 Dashboard Analytics
* 🤖 Book Recommendation Module (extendable)
* 🌐 RESTful APIs

---

## 🛠️ Tech Stack

| Layer    | Technology                    |
| -------- | ----------------------------- |
| Backend  | Django, Django REST Framework |
| Frontend | React (Vite)                  |
| Database | PostgreSQL                    |
| Auth     | JWT (SimpleJWT)               |

---

## 📂 Project Structure

```
smart-library/
│
├── backend/
│   ├── apps/
│   │   ├── books/
│   │   ├── borrowing/
│   │   └── recommendations/
│   ├── config/
│   └── manage.py
│
├── frontend/
│   ├── src/
│   └── package.json
│
└── .env
```

---

## ⚙️ Setup Instructions

### 🔹 1. Clone Repository

```bash
git clone https://github.com/Mahesh882r/Smart-Library-Book-Recommender.git
cd Smart-Library-Book-Recommender
```

---

### 🔹 2. Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

---

### 🔹 3. Configure Environment Variables

Create a `.env` file in root:

```env
SECRET_KEY=your-secret-key
DEBUG=True

DB_NAME=smart_library
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=127.0.0.1
DB_PORT=5432

CORS_ALLOWED_ORIGINS=http://localhost:5173
```

---

### 🔹 4. Apply Migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

---

### 🔹 5. Create Superuser

```bash
python manage.py createsuperuser
```

---

### 🔹 6. Run Backend Server

```bash
python manage.py runserver
```

👉 Backend runs on:
http://127.0.0.1:8000/

---

### 🔹 7. Frontend Setup

```bash
cd ../frontend
npm install
npm run dev
```

👉 Frontend runs on:
http://localhost:5173/

---

## 🔐 Admin Panel

Access Django admin:

```
http://127.0.0.1:8000/admin/
```

---

## 📊 Dashboard

* Total Books
* Active Borrows
* Returned Books
* Recommendations

---

## 🧪 Sample Workflow

1. Create admin user
2. Add books from admin panel
3. Create borrow records
4. View dashboard analytics

---

## 🚨 Important Notes

* ❌ Do NOT push `.env`
* ❌ Do NOT push `node_modules`
* ❌ Do NOT push `venv`

---

## 🔮 Future Enhancements

* AI-based recommendation system (ML)
* Book rating & review system
* Email notifications
* Deployment (Docker / Cloud)

---

## 👨‍💻 Author

**Mahesh Ramineni**

---

## ⭐ If you like this project

Give it a ⭐ on GitHub!
