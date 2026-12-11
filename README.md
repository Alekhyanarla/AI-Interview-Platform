# AI Interview Preparation Platform

A MERN stack web application that helps users practise interview questions, write answers, and save their practice sessions for later review.

## Features

- User registration with input validation.
- Technical and Behavioral interview categories.
- Add interview questions and answers.
- Save interview practices to MongoDB.
- View previously saved practices.
- Automatically retrieve saved practices after refreshing the page.
- Password hashing using bcryptjs.
- API error handling and required-field validation.

## Technologies Used

- **Frontend:** React, Vite, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Other:** bcryptjs, dotenv, CORS

## Project Architecture

```text
React Frontend
      |
      | Axios API Requests
      v
Node.js + Express Backend
      |
      v
MongoDB Database
```

## Project Structure

```text
AI-Interview-Platform/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
├── frontend/
│   ├── src/
│   ├── package.json
│   └── index.html
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/Alekhyanarla/AI-Interview-Platform.git
cd AI-Interview-Platform
```

### 2. Install backend dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace the MongoDB value with your own connection string. Do not share or commit your `.env` file.

### 4. Start the backend

From the project root:

```bash
node backend/server.js
```

The backend runs at `http://localhost:5000`.

### 5. Install frontend dependencies

Open another terminal:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually `http://localhost:5173`.

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a user |
| GET | `/api/auth/test` | Test authentication routes |
| POST | `/api/interviews` | Save an interview practice |
| GET | `/api/interviews/:userId` | Retrieve saved practices |

## Testing

The following workflows were tested:

- User registration.
- Duplicate email validation.
- Required-field validation.
- Saving interview questions and answers.
- Retrieving saved interview practices.
- Persisting and retrieving practices after refreshing the frontend.

## Current Limitations and Future Improvements

- AI-generated interview questions can be added in a future version.
- Speech-based answers and evaluation can be added in a future version.
- User login and token-based authentication can be added in a future version.

## AI-Assisted Development Experience

This project was developed with assistance from AI development tools, including Code0. AI suggestions were reviewed and tested before being incorporated.

### Code0 Development Activities

Document 3–5 actual Code0 activities here. For each activity, include:

1. **Task:** What you asked Code0 to help with.
2. **AI assistance:** What Code0 suggested or generated.
3. **Independent verification:** How you tested or checked the result.
4. **Outcome:** What improved or was fixed.

## Screenshots

Add screenshots of the working application here.

