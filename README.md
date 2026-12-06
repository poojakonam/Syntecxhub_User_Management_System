# User Management System API

## Project Description
The User Management System is a RESTful API developed using Node.js, Express.js, and MongoDB. It allows users to register, log in, view, update, and delete user details securely.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Postman

## Features
- User Registration
- User Login
- Password Hashing
- JWT Authentication
- Get All Users
- Get User by ID
- Update User Details
- Delete User
- Protected API Routes

## Project Structure
```text
Syntecxhub_User_Management_System/
│
├── config/
│   └── db.js
├── controllers/
│   └── userController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   └── user.js
├── routes/
│   └── userRouters.js
├── .gitignore
├── package.json
└── server.js
```

## Installation and Setup

1. Clone the repository:

```bash
git clone https://github.com/poojakonam/Syntecxhub_User_Management_System.git
```

2. Open the project folder:

```bash
cd Syntecxhub_User_Management_System
```

3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure your environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm start
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/users/register | Register User |
| POST | /api/users/login | Login User |
| GET | /api/users | Get All Users |
| GET | /api/users/:id | Get User by ID |
| PUT | /api/users/:id | Update User |
| DELETE | /api/users/:id | Delete User |

**Note:** GET, PUT, and DELETE routes require a valid Bearer Token.

## API Testing
All API endpoints were tested using Postman.

## Internship
Task 1 – User Management System API

Developed as part of the Syntecxhub Internship Program.
