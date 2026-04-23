# 🎓 Student Grievance Management System
**MERN Stack | AI308B | MSE-2 Project**

---

## 📁 Project Structure

```
grievance-system/
├── backend/
│   ├── controllers/
│   │   ├── authController.js       # register, login, getMe
│   │   └── grievanceController.js  # CRUD + search
│   ├── middleware/
│   │   └── authMiddleware.js       # JWT protect middleware
│   ├── models/
│   │   ├── Student.js              # Student schema (bcrypt pre-save)
│   │   └── Grievance.js            # Grievance schema
│   ├── routes/
│   │   ├── authRoutes.js           # /api/register, /api/login, /api/me
│   │   └── grievanceRoutes.js      # /api/grievances CRUD + search
│   ├── .env.example
│   ├── package.json
│   └── server.js                   # Express entry point
│
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── GrievanceForm.js    # Submit + Edit form
│   │   │   ├── GrievanceList.js    # List with edit/delete
│   │   │   └── ProtectedRoute.js   # Route guard
│   │   ├── pages/
│   │   │   ├── Register.js         # Registration page
│   │   │   ├── Login.js            # Login page
│   │   │   └── Dashboard.js        # Main dashboard
│   │   ├── utils/
│   │   │   ├── api.js              # Axios instance + interceptors
│   │   │   └── AuthContext.js      # Global auth state
│   │   ├── App.js                  # Routes setup
│   │   ├── App.css                 # All styles
│   │   └── index.js                # React entry
│   └── package.json
│
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone & Navigate
```bash
git clone <your-repo-url>
cd grievance-system
```

### 2. Backend Setup
```bash
cd backend
npm install

# Create .env file
cp .env.example .env
# Edit .env with your MongoDB URI and JWT secret
```

**`.env` file contents:**
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/grievanceDB
JWT_SECRET=your_super_secret_key_here
CLIENT_URL=http://localhost:3000
```

```bash
# Start backend
npm run dev       # development (nodemon)
npm start         # production
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install

# Optional: create .env for custom API URL
echo "REACT_APP_API_URL=http://localhost:5000/api" > .env

npm start         # Runs on http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/register` | Public | Register new student |
| POST | `/api/login` | Public | Login & get JWT token |
| GET | `/api/me` | Private | Get current user |
| POST | `/api/grievances` | Private | Submit grievance |
| GET | `/api/grievances` | Private | Get all grievances |
| GET | `/api/grievances/search?title=xyz` | Private | Search by title |
| GET | `/api/grievances/:id` | Private | Get single grievance |
| PUT | `/api/grievances/:id` | Private | Update grievance |
| DELETE | `/api/grievances/:id` | Private | Delete grievance |

### Headers (for protected routes):
```
Authorization: Bearer <your_jwt_token>
```

---

## 🧪 Postman Testing

**Register:**
```json
POST http://localhost:5000/api/register
{
  "name": "Ravi Kumar",
  "email": "ravi@example.com",
  "password": "password123"
}
```

**Login:**
```json
POST http://localhost:5000/api/login
{
  "email": "ravi@example.com",
  "password": "password123"
}
```

**Submit Grievance** *(add `Authorization: Bearer <token>` header)*:
```json
POST http://localhost:5000/api/grievances
{
  "title": "Wi-Fi not working in hostel",
  "description": "The internet connection in Block C has been down for 3 days now causing issues with online assignments.",
  "category": "Hostel"
}
```

**Search:**
```
GET http://localhost:5000/api/grievances/search?title=wifi
Authorization: Bearer <token>
```

---

## 🚀 Deployment

### GitHub
```bash
git init
git add .
git commit -m "Initial commit - Student Grievance System"
git remote add origin https://github.com/<username>/grievance-system.git
git push -u origin main
```

### Render (Backend)
1. Go to [render.com](https://render.com) → New → Web Service
2. Connect your GitHub repo
3. Set **Root Directory** to `backend`
4. **Build Command:** `npm install`
5. **Start Command:** `node server.js`
6. Add Environment Variables: `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`

### Render (Frontend)
1. New → Static Site
2. Set **Root Directory** to `frontend`
3. **Build Command:** `npm install && npm run build`
4. **Publish Directory:** `build`
5. Add Environment Variable: `REACT_APP_API_URL=https://<your-backend>.onrender.com/api`

---

## 🔐 Security Features
- Passwords hashed with **bcrypt** (12 salt rounds)
- **JWT** tokens (7-day expiry)
- Protected routes via middleware
- Ownership check on all grievance operations
- Global 401 interceptor in Axios (auto-logout)

---

## 📦 Tech Stack
| Layer | Technology |
|-------|-----------|
| Frontend | React 18, React Router 6, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | bcryptjs, jsonwebtoken |
| Deployment | GitHub + Render |
