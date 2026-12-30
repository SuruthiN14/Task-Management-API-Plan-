\# Taskora - Task Management System



A full-stack Task Management System built using React, Node.js, Express.js and MongoDB. Taskora helps users create, organize, track and manage their daily tasks through a responsive dashboard.



\## Features



\### Task Management

\- Create new tasks.

\- View all tasks.

\- Update existing tasks.

\- Delete tasks.

\- Track task status and priority.

\- Assign categories and due dates.



\### Dashboard

\- View task statistics.

\- Monitor pending, in-progress and completed tasks.

\- Search tasks.

\- Filter tasks by status, priority and category.

\- Sort and paginate task lists.

\- View overdue tasks.



\### User Interface

\- Responsive dashboard.

\- Navy-blue sidebar with a light-blue theme.

\- Task cards and task forms.

\- Search and navigation.

\- Calendar view.

\- Productivity report.

\- Profile and settings sections.



\## Technologies Used



| Part | Technologies |

|---|---|

| Frontend | React.js, Vite |

| Styling | CSS |

| HTTP Client | Axios |

| Icons | Lucide React |

| Backend | Node.js, Express.js |

| Database | MongoDB |

| ODM | Mongoose |

| API Testing | Postman |

| Version Control | Git and GitHub |



\## Project Structure



```text

task-management-system/

â”‚

â”œâ”€â”€ Backend/

â”‚   â”œâ”€â”€ Config/

â”‚   â”‚   â”œâ”€â”€ db.js

â”‚   â”‚   â””â”€â”€ server.js

â”‚   â”œâ”€â”€ controllers/

â”‚   â”‚   â””â”€â”€ taskController.js

â”‚   â”œâ”€â”€ middleware/

â”‚   â”‚   â””â”€â”€ errorMiddleware.js

â”‚   â”œâ”€â”€ models/

â”‚   â”‚   â””â”€â”€ taskModel.js

â”‚   â”œâ”€â”€ routes/

â”‚   â”‚   â””â”€â”€ taskRoutes.js

â”‚   â”œâ”€â”€ .env.example

â”‚   â”œâ”€â”€ .gitignore

â”‚   â”œâ”€â”€ package.json

â”‚   â””â”€â”€ server.js

â”‚

â”œâ”€â”€ Frontend/

â”‚   â”œâ”€â”€ public/

â”‚   â”œâ”€â”€ src/

â”‚   â”‚   â”œâ”€â”€ components/

â”‚   â”‚   â”œâ”€â”€ services/

â”‚   â”‚   â”œâ”€â”€ App.jsx

â”‚   â”‚   â”œâ”€â”€ App.css

â”‚   â”‚   â”œâ”€â”€ index.css

â”‚   â”‚   â””â”€â”€ main.jsx

â”‚   â”œâ”€â”€ package.json

â”‚   â””â”€â”€ vite.config.js

â”‚

â””â”€â”€ README.md

```



\## Installation and Setup



\### 1. Clone the Repository



```bash

git clone https://github.com/SuruthiN14/Task-Management-API-Plan-.git

cd task-management-system

```



\### 2. Backend Setup



```bash

cd Backend

npm install

```



Create a `.env` file inside the Backend folder:



```env

PORT=5000

MONGODB\_URI=mongodb://127.0.0.1:27017/TaskManagementCluster

```



Make sure MongoDB is running.



Start the backend:



```bash

npm run dev

```



Backend runs at:



```text

http://localhost:5000

```



\### 3. Frontend Setup



Open another terminal:



```bash

cd Frontend

npm install

npm run dev

```



Open the local frontend URL:



```text

http://localhost:5173

```



\## API Documentation



Base URL:



```text

http://localhost:5000/api/tasks

```



| Method | Endpoint | Description |

|---|---|---|

| POST | `/api/tasks` | Create a task |

| GET | `/api/tasks` | Get all tasks |

| GET | `/api/tasks/:id` | Get a task by ID |

| PATCH | `/api/tasks/:id` | Update a task |

| DELETE | `/api/tasks/:id` | Delete a task |

| GET | `/api/tasks/stats` | Get task statistics |

| GET | `/api/tasks/overdue` | Get overdue tasks |



\### Filtering and Search



Examples:



```text

GET /api/tasks?status=Pending

GET /api/tasks?priority=High

GET /api/tasks?category=Project

GET /api/tasks?search=Python

GET /api/tasks?sort=latest

GET /api/tasks?page=1\&limit=5

```



\### Task Fields



\- `title`

\- `description`

\- `category`

\- `status`

\- `priority`

\- `dueDate`



Available status values:

\- Pending

\- In Progress

\- Completed



Available priority values:

\- Low

\- Medium

\- High



Available categories:

\- Study

\- Personal

\- Work

\- Project

\- Other



\## API Testing with Postman



The REST API can be tested using Postman.



The test collection covers:



\- Server status.

\- Create, read, update and delete operations.

\- Status and priority filtering.

\- Task search and sorting.

\- Task statistics.

\- Overdue tasks.

\- Pagination and category filtering.

\- Invalid input validation.

\- Invalid and non-existent task IDs.



\## Database



MongoDB is used to store task information.



Database name:



```text

TaskManagementCluster

```



Collection:



```text

tasks

```



Mongoose is used for database operations, schema validation and data management.



\## Author



\*\*Suruthi N\*\*



GitHub: \[SuruthiN14](https://github.com/SuruthiN14)



\## Project



\*\*Taskora - Task Management System\*\*



Milestone Project 3 - Node.js and MongoDB


