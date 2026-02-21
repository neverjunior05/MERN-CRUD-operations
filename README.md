# MERN CRUD Application

A full-stack CRUD web application built with MongoDB, Express.js, React (HTML/CSS/Vanilla JS), and Node.js.

## Project Structure

```
MERN_CRUD/
├── server/                          # Backend (Node.js + Express)
│   ├── index.js                     # Server entry point (port 1000)
│   ├── package.json                 # Backend dependencies
│   ├── controller/
│   │   └── userController.js        # CRUD logic (create, read, update, delete)
│   ├── model/
│   │   └── userModel.js             # MongoDB User schema
│   ├── routes/
│   │   └── userRoutes.js            # API route definitions
│   └── test/
│       └── test_api.js              # API testing script
│
├── frontend/                        # Frontend (HTML/CSS/Vanilla JS)
│   ├── index.html                   # Main page
│   ├── styles.css                   # Modern UI styles
│   ├── app.js                       # Frontend logic & API calls
│   └── README.md                    # Frontend-specific docs
│
├── package.json                     # Root dependencies
└── README.md                        # This file
```

## Architecture Overview

### Tech Stack

**Backend:**
- Node.js + Express.js
- MongoDB (NoSQL database)
- Mongoose (ODM for MongoDB)
- CORS enabled for cross-origin requests

**Frontend:**
- Pure HTML5 + CSS3 (no frameworks)
- Vanilla JavaScript (ES6+)
- Fetch API for HTTP requests
- Modern dark UI with gradient theme

### How Frontend Connects to Backend

The frontend communicates with the backend via **HTTP REST API** using the Fetch API.

#### API Base URL
```javascript
const API_BASE = 'http://localhost:1000/api';
```

#### Available Endpoints

| Method | Route | Purpose |
|--------|-------|---------|
| POST | `/api/user` | Create a new user |
| GET | `/api/users` | Get all users |
| GET | `/api/user/:id` | Get a specific user |
| PUT | `/api/user/:id` | Update a user |
| DELETE | `/api/user/:id` | Delete a user |

#### Example Frontend Request
```javascript
// Create user
const response = await fetch('http://localhost:1000/api/user', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, address })
});
const user = await response.json();
```

#### CORS Configuration
The backend enables CORS using the `cors` npm package to allow requests from `http://localhost:5000` (or any origin):
```javascript
import cors from 'cors';
app.use(cors());
```

---

## How to Run the Application

### Prerequisites
- Node.js (v14+) installed
- MongoDB running locally on `mongodb://localhost:27017/merncrud`
  - Or update `MONGO_URL` in `server/index.js` if using a different MongoDB instance

### Step 1: Install Dependencies

**Backend:**
```bash
cd server
npm install
```

**Frontend** (optional, app.js/index.html + CSS already exist):
```bash
cd frontend
# No npm install needed for frontend (it's vanilla JS)
```

### Step 2: Start the Backend Server

From the project root:
```bash
node server/index.js
```

Expected output:
```
✅ Connected to MongoDB
🚀 Server running on port 1000
```

The backend is now running at **http://localhost:1000/api**

### Step 3: Start the Frontend Server

In a new terminal, from the project root:
```bash
cd frontend
npx http-server -c-1 -p 5000
```

The frontend is now running at **http://localhost:5000**

### Step 4: Open in Browser

Open your browser and navigate to: **http://localhost:5000**

You should see:
- ✅ List of existing users from the database
- ✅ Form to create a new user
- ✅ Edit and Delete buttons for each user

---

## Data Flow Diagram

```
┌─────────────────────────────────────────────────────┐
│        Browser (Frontend)                           │
│  http://localhost:5000                              │
│                                                     │
│  ┌────────────────┐                                 │
│  │  index.html    │                                 │
│  │  styles.css    │                                 │
│  │  app.js        │  ◄─── User Interactions        │
│  └────────────────┘                                 │
│         │                                           │
│         │ HTTP Requests (Fetch API)                 │
│         ▼                                           │
└─────────┼─────────────────────────────────────────┘
          │
          │ http://localhost:1000/api
          │
          ▼
┌─────────────────────────────────────────────────────┐
│        Backend (Node.js + Express)                  │
│  http://localhost:1000/api                          │
│                                                     │
│  ┌──────────────────────────────────────────────┐   │
│  │  index.js                                    │   │
│  │  - Middleware (cors, json parser)            │   │
│  │  - Route handlers                            │   │
│  └──────────────────────────────────────────────┘   │
│         │                                           │
│         ▼                                           │
│  ┌──────────────────────────────────────────────┐   │
│  │  userController.js                           │   │
│  │  - createUser()  → POST /api/user            │   │
│  │  - getUsers()    → GET  /api/users           │   │
│  │  - updateUser()  → PUT  /api/user/:id        │   │
│  │  - deleteUser()  → DELETE /api/user/:id      │   │
│  └──────────────────────────────────────────────┘   │
│         │                                           │
│         ▼                                           │
│  ┌──────────────────────────────────────────────┐   │
│  │  userModel.js (Mongoose)                     │   │
│  │  - name (String, required)                   │   │
│  │  - email (String, unique, required)          │   │
│  │  - address (String, required)                │   │
│  └──────────────────────────────────────────────┘   │
│         │                                           │
└─────────┼─────────────────────────────────────────┘
          │
          ▼
┌─────────────────────────────────────────────────────┐
│        MongoDB Database                             │
│  mongodb://localhost:27017/merncrud                 │
│  Collection: users                                  │
│                                                     │
│  Example Document:                                  │
│  {                                                  │
│    _id: ObjectId("69981add17e6ef2462fc7181"),      │
│    name: "john",                                    │
│    email: "john@gmail.com",                         │
│    address: "pdp",                                  │
│    __v: 0                                           │
│  }                                                  │
└─────────────────────────────────────────────────────┘
```

---

## Key Features

✅ **Create Users** - Form to add new users with unique email validation
✅ **Read Users** - Displays all users in a searchable table on page load
✅ **Update Users** - Click "Edit" to modify user details
✅ **Delete Users** - Remove users with confirmation
✅ **Real-time UI** - Table updates instantly after create/update/delete
✅ **Error Handling** - User-friendly error messages for validation and server errors
✅ **Modern UI** - Dark theme with gradient buttons and glass-morphism cards
✅ **CORS Enabled** - Frontend and backend can communicate across different origins
✅ **Responsive Design** - Works on desktop and mobile browsers

---

## Frontend Features

### User Interface
- **Create Form** - Input fields for name, email, address
- **Users Table** - Displays all users with actions (Edit, Delete)
- **Refresh Button** - Manually reload the user list
- **Success/Error Messages** - Toast-style notifications
- **Edit Mode** - Form title and button text changes when editing

### JavaScript Functions
- `loadUsers()` - Fetch all users from backend and render table
- `editUser(userId)` - Load user data into form for editing
- `deleteUser(userId)` - Delete user with confirmation
- `resetForm()` - Clear form and return to create mode
- `showMessage(text, type)` - Display notification messages
- `escapeHtml(text)` - Prevent XSS attacks

---

## Common Issues & Solutions

### Issue: "Failed to fetch" error in browser console
**Cause:** Backend not running or CORS not enabled
**Solution:** 
1. Ensure `node server/index.js` is running
2. Verify CORS middleware is enabled in `server/index.js`
3. Check that backend URL in `frontend/app.js` is `http://localhost:1000/api`

### Issue: Cannot connect to MongoDB
**Cause:** MongoDB service not running
**Solution:**
1. Start MongoDB service:
   ```bash
   mongod    # Windows/Mac/Linux
   ```
2. Or update `MONGO_URL` in `server/index.js` to your MongoDB connection string

### Issue: Port already in use (EADDRINUSE)
**Cause:** Another process is using port 1000 or 5000
**Solution:**
1. Kill existing node processes:
   ```bash
   taskkill /F /IM node.exe    # Windows
   killall node                 # Mac/Linux
   ```
2. Or change ports in server files and update frontend API_BASE

### Issue: Cannot create user with duplicate email
**Cause:** Email field has unique constraint in MongoDB
**Solution:** Use a different email. Email must be unique for each user.

---

## Environment Variables

Create a `.env` file in the `server/` directory (optional):
```
PORT=1000
MONGO_URL=mongodb://localhost:27017/merncrud
```

If not provided, defaults are used (as shown above).

---

## Testing

### Test with curl (Backend API)
```bash
# Get all users
curl http://localhost:1000/api/users

# Create user
curl -X POST http://localhost:1000/api/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","address":"123 Main St"}'

# Update user (replace ID)
curl -X PUT http://localhost:1000/api/user/69981add17e6ef2462fc7181 \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Updated","email":"alice.new@example.com","address":"456 New St"}'

# Delete user
curl -X DELETE http://localhost:1000/api/user/69981add17e6ef2462fc7181
```

---

## Development Notes

- **Backend hot-reload:** Use `npm run dev` (requires nodemon, configured in `package.json`)
- **Frontend:** Refresh browser to reload (static HTTP server)
- **Database:** MongoCompass or MongoDB shell for manual DB inspection
- **Console Logs:** Check browser DevTools Console (F12) for frontend errors and API call logs

---

## Next Steps

- Add user authentication (JWT/OAuth)
- Implement pagination for large user lists
- Add search/filter functionality
- Deploy to cloud (Heroku, Vercel, AWS, etc.)
- Add tests (Jest, Mocha)
- Migrate frontend to React for component reusability

---

## License

MIT
