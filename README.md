# Game Bug Tracking System

A full-stack web application for reporting, tracking, updating, and managing game bugs.

## Features

- Report new bugs with priority levels.
- View all reported bugs.
- Track bug status: Open, In Progress, and Fixed.
- Update bug status.
- Delete bug reports.
- Search bugs by title.
- Filter bugs by priority.
- Dashboard statistics.
- MySQL database integration.
- Backend input validation and error handling.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js

**Database**
- MySQL
- mysql2

**Other Tools**
- npm
- dotenv
- Git and GitHub

## Project Structure

```text
game-bug-tracker/
├── backend/
├── frontend/
├── database/
├── .gitignore
└── README.md
```

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/SahithSharma/game-bug-tracker.git
cd game-bug-tracker
```

### 2. Install dependencies

```bash
cd backend
npm install
```

### 3. Configure environment variables

Copy `.env.example` to `.env` inside the backend folder.

Update the values with your own MySQL credentials.

### 4. Create the database

Run `database/schema.sql` in MySQL.

### 5. Start the application

From the project root:

```bash
node backend/server.js
```

### 6. Open the application

Visit:

```text
http://localhost:3001/
```

## Learning Outcomes

This project demonstrates practical experience with frontend and backend development, REST APIs, MySQL integration, CRUD operations, environment variables, input validation, and error handling.

## Author

**Sahith Sharma**

GitHub: https://github.com/SahithSharma