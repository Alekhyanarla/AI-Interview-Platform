# AI Interview Preparation Platform

A MERN stack web application that helps users practise interview questions, write answers, and save their practice sessions for later review.

## Features

- User registration and login with token-based authentication.
- Input validation and duplicate email validation.
- Technical and Behavioral interview categories.
- Add interview questions and answers.
- Save interview practices to MongoDB.
- View previously saved practices.
- Automatically retrieve saved practices after refreshing the page.
- Password hashing using bcryptjs.
- API error handling and required-field validation.

## Technologies Used

- **Frontend:** React.js, Vite, CSS, Axios
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT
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
├── screenshots/
│   ├── registration.png
│   ├── login.png
│   ├── dashboard.png
│   └── saved-practices.png
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── .env.example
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

From the project root, run:

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `backend` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret_at_least_32_characters
```

Replace the values with your own configuration.

**Important:** Do not upload your actual `.env` file or expose your database credentials and JWT secret on GitHub.

### 4. Start the backend

From the project root, run:

```bash
node backend/server.js
```

The backend runs at:

`http://localhost:5000`

### 5. Install frontend dependencies

Open another terminal and run:

```bash
cd frontend
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/test` | Test authentication routes |
| POST | `/api/interviews` | Save an interview practice |
| GET | `/api/interviews` | Retrieve the logged-in user's practices |

## Testing

The following application workflows were tested:

- User registration.
- User login and authentication.
- Duplicate email validation.
- Required-field validation.
- Saving interview questions and answers.
- Retrieving saved interview practices.
- Persisting and retrieving practices after refreshing the frontend.

## Current Limitations and Future Improvements

- Password reset functionality is not currently available.
- Users cannot edit or delete saved interview practices.
- Interview questions and answers are entered manually.
- AI-generated interview questions and automated answer evaluation can be added in a future version.
- Speech-based answers and evaluation can be introduced in future versions.

## AI-Assisted Development Experience

Code0, the VS Code AI development extension, was used during development to understand the project structure, review existing code, assist with implementation, and debug issues.

AI-generated suggestions were reviewed, and changes were independently checked during development.

### Code0 Development Activities

**1. Authentication and JWT Configuration**

- **Task:** Review and improve authentication handling.
- **AI Assistance:** Helped inspect JWT configuration and authentication middleware.
- **Independent Verification:** Started the backend and checked authentication routes.
- **Outcome:** Improved authentication configuration and error handling.

**2. Duplicate Email Registration Handling**

- **Task:** Handle duplicate user registration.
- **AI Assistance:** Suggested handling MongoDB duplicate-key errors.
- **Independent Verification:** Reviewed the controller changes and tested registration.
- **Outcome:** Duplicate email errors receive an appropriate response.

**3. Interview Practice API Validation**

- **Task:** Improve validation when saving interview practices.
- **AI Assistance:** Helped review the controller and input validation.
- **Independent Verification:** Checked category, question, and answer validation.
- **Outcome:** Improved API input validation and error responses.

**4. MongoDB Integration**

- **Task:** Review database models and integration.
- **AI Assistance:** Helped inspect the User and Interview models.
- **Independent Verification:** Checked the database connection and practice persistence.
- **Outcome:** User and interview practice data are stored in MongoDB.

**5. Debugging and Testing**

- **Task:** Investigate issues in the interview practice workflow.
- **AI Assistance:** Helped inspect frontend requests, backend routes, and controllers.
- **Independent Verification:** Tested the application workflows.
- **Outcome:** Improved debugging and understanding of frontend-backend communication.

## Screenshots

The following screenshots demonstrate the application's main pages.

### 1. Registration Page

![Registration Page](screenshots/registration.png)

### 2. Login Page

![Login Page](screenshots/login.png)

### 3. Interview Practice Dashboard

![Interview Practice Dashboard](screenshots/dashboard.png)

### 4. Saved Interview Practices

![Saved Interview Practices](screenshots/saved-practices.png)

---

## Author

**Narla Lakshmi Alekhya**

GitHub: [Alekhyanarla](https://github.com/Alekhyanarla)
