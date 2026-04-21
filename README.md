# Student Team Members Management Application

A full-stack web application built to manage student team members effectively. This application allows users to add new members (with profile images), visualize the entire roster of the team, and click into specific members to see expanded details.

## Tech Stack
* **Frontend**: React.js (Vite), React Router DOM, Axios
* **Backend**: Node.js, Express.js, Multer
* **Database**: MongoDB (Mongoose)

## Features
* **Add Member**: Upload a new member into the system including a physical profile image via `multipart/form-data`.
* **View Members**: Automatically visualizes a grid of all members fetched securely from the backend.
* **View Member Details**: Click 'View Details' on any member card to generate an expanded, dedicated data page using URL routing parameters.

## Installation Steps

### Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Ensure your local `mongod` service is running, or map the `MONGO_URI` directly in `backend/.env`.
4. Start the Express server:
   ```bash
   npm start
   ```

### Frontend Setup
1. Open a second terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install the React dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm start
   ```

## Folder Structure

```
root/
├── backend/
│   ├── config/          # MongoDB connectivity
│   ├── controllers/     # API route logical handlers
│   ├── models/          # Mongoose DB schemas
│   ├── routes/          # Express route definitions
│   ├── uploads/         # Static profile image storage
│   ├── server.js        # Main backend application entry
│   └── .env             # Server variables
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # React Router views
│   │   ├── services/    # Axios HTTP fetch logic
│   │   ├── App.jsx      # Navigation infrastructure
│   │   └── App.css      # User Interface styling
│   └── package.json     # Scripts and dependencies
└── README.md            # You are here
```

## API Endpoints

* `GET /api/test`: Validate the REST API is actively listening online.
* `GET /api/members`: Fetch a global array of all registered Team Members.
* `GET /api/members/:id`: Fetch a specific user's attributes matching their UUID parameters.
* `POST /api/members`: Handles submitting a new user. Supports raw JSON and Multer file uploads (`multipart/form-data`).

## Notes
- Physical images uploaded are persistently stored inside the `backend/uploads` directory to avoid database bloating.
- The default `MONGO_URI` directs data directly into `mongodb://127.0.0.1:27017/student-team`. This requires a local MongoDB community instance operating before booting the backend server. You can swap this with an Atlas URL if hosted externally.
