# Task Tracker

A simple full-stack task tracker web application built with Node.js, Express, and vanilla JavaScript.

## Project Structure

```
task-tracker/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── script.js
└── README.md
```

## Setup Instructions

1. **Install Dependencies**
   ```
   npm install
   ```

2. **Start the Server**
   ```
   npm start
   ```

3. **Open in Browser**
   - Navigate to `http://localhost:3000`
   - The application will load the frontend and you can start using the task tracker

## Features

- **Add Task**: Enter a task in the input field and click "Add Task"
- **Mark as Completed**: Check the checkbox next to a task to mark it as completed
- **Delete Task**: Click the "Delete" button next to a task to remove it
- **Filter Tasks**:
  - "All": Shows all tasks
  - "Pending": Shows tasks that are not completed
  - "Completed": Shows tasks that are completed

## API Endpoints

The backend provides the following REST API endpoints:

- `GET /tasks` - Retrieve all tasks
- `POST /tasks` - Create a new task (body: `{ "text": "Task description" }`)
- `PUT /tasks/:id` - Update a task's completion status (body: `{ "completed": true/false }`)
- `DELETE /tasks/:id` - Delete a task by ID

## Technologies Used

- **Backend**: Node.js, Express.js
- **Frontend**: HTML, CSS, JavaScript
- **Data Storage**: In-memory (no database required)
