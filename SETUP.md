# Smart Library — Setup Guide (Windows + PyCharm)

## Prerequisites

### 1. Python 3.11
- Download from https://www.python.org/downloads/
- During install: **check "Add Python to PATH"**
- Verify: open CMD and run `python --version`

### 2. Node.js 18+
- Download from https://nodejs.org/ (LTS version)
- Verify: `node --version` and `npm --version`

### 3. PostgreSQL 15
- Download from https://www.postgresql.org/download/windows/
- During install: note your **postgres password**
- After install, open **pgAdmin** → right-click Databases → Create → Name: `smart_library`

---

## Backend Setup (Django REST)

### Step 1 — Open project in PyCharm
1. File → Open → select the `backend/` folder
2. PyCharm will detect it as a Python project

### Step 2 — Create virtual environment
In PyCharm Terminal (bottom bar):
```
python -m venv venv
venv\Scripts\activate
```

### Step 3 — Install dependencies
```
pip install -r requirements.txt
```

### Step 4 — Configure environment
```
copy .env.example .env
```
Open `.env` and fill in:
```
SECRET_KEY=any-long-random-string-here
DB_NAME=smart_library
DB_USER=postgres
DB_PASSWORD=your_postgres_password
DB_HOST=localhost
DB_PORT=5432
```

### Step 5 — Configure PyCharm Django support
- Settings → Languages & Frameworks → Django
- Check **Enable Django Support**
- Django project root: `<path>\smart-library\backend`
- Settings file: `config/settings.py`
- Manage script: `manage.py`

### Step 6 — Run migrations
```
python manage.py migrate
```

### Step 7 — Create admin user
```
python manage.py createsuperuser
```

### Step 8 — Load seed data (optional)
```
python manage.py shell
```
Then in the shell:
```python
import psycopg2, os
from dotenv import load_dotenv
load_dotenv()
# Or simply run the schema.sql file in pgAdmin Query Tool
```
Or open pgAdmin → Query Tool → paste contents of `schema.sql` → Run

### Step 9 — Start the server
```
python manage.py runserver
```
API is now live at: http://localhost:8000/api/
Admin panel: http://localhost:8000/admin/

---

## Frontend Setup (Vue 3)

Open a **new terminal** in PyCharm (click the + icon in the terminal tab):
```
cd ..\frontend
npm install
```

Copy the env file:
```
copy .env.example .env
```

Start the dev server:
```
npm run dev
```
App is now live at: http://localhost:5173

---

## Mobile Setup (React Native + Expo)

Open another terminal:
```
cd ..\mobile
npm install
npx expo start
```

- Press `a` to open Android emulator (requires Android Studio)
- Or scan the QR code with **Expo Go** app on your phone (phone and PC on same WiFi)

> Note: The mobile app connects to `10.0.2.2:8000` for Android emulator.
> For physical device, change `BASE_URL` in `mobile/src/api/client.js` to your PC's local IP (e.g. `192.168.1.x`).

---

## API Reference

| Method | Endpoint                     | Description              | Auth Required |
|--------|------------------------------|--------------------------|---------------|
| POST   | /api/auth/login/             | Get JWT tokens           | No            |
| POST   | /api/auth/refresh/           | Refresh access token     | No            |
| GET    | /api/books/                  | List books (+ search)    | Yes           |
| GET    | /api/books/{id}/             | Book detail              | Yes           |
| POST   | /api/books/                  | Create book (admin)      | Admin         |
| PUT    | /api/books/{id}/             | Update book (admin)      | Admin         |
| DELETE | /api/books/{id}/             | Delete book (admin)      | Admin         |
| GET    | /api/borrows/                | My borrow history        | Yes           |
| POST   | /api/borrows/                | Borrow a book            | Yes           |
| POST   | /api/borrows/{id}/return/    | Return a book            | Yes           |
| GET    | /api/recommendations/        | My recommendations       | Yes           |

---

## Project Structure Summary

```
smart-library/
├── backend/          Django REST API (Python)
├── frontend/         Vue 3 web app
├── mobile/           React Native mobile app
└── SETUP.md          This file
```

---

## Common Issues

**"ModuleNotFoundError: No module named 'dotenv'"**
→ Make sure venv is activated: `venv\Scripts\activate`

**"could not connect to server" (PostgreSQL)**
→ Check pgAdmin is running and your .env DB credentials are correct

**CORS errors in browser**
→ Ensure `CORS_ALLOWED_ORIGINS` in `.env` includes `http://localhost:5173`

**Mobile can't connect to backend**
→ Use your PC's WiFi IP instead of localhost in `mobile/src/api/client.js`
