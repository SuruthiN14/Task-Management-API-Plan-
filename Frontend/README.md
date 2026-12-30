# Task Management System – Frontend

A responsive task management application built using React and Vite. It connects to a Node.js and Express REST API with MongoDB to manage tasks.

## Features

- View all tasks
- Create new tasks
- Update existing tasks
- Delete tasks
- View task statistics
- Filter and organize tasks
- Manage task categories
- Display task priority and status

## Technologies Used

- React.js
- Vite
- JavaScript
- Axios
- Lucide React
- CSS
- Node.js and Express (Backend API)
- MongoDB (Database)

## Project Structure

```text
Frontend/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── TaskCard.jsx
│   │   └── TaskForm.jsx
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## Installation and Setup

1. Navigate to the Frontend folder:

```bash
cd Frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal, usually:

```text
http://localhost:5173
```

## Backend Connection

The frontend communicates with the backend API running at:

```text
http://localhost:5000/api
```

Make sure the backend server and MongoDB are running before using the application.

## Author

Suruthi N