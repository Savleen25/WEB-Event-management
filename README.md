# EventHub – Event Management System (Backend REST API)

EventHub is a beginner-friendly RESTful backend API built using **Node.js**, **Express.js**, and **MongoDB Atlas** with **Mongoose**. It provides complete CRUD (Create, Read, Update, Delete) functionality to manage event listings for college and campus events.

---

## 🛠 Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB Atlas (Cloud Database)
- **ODM:** Mongoose
- **Language:** JavaScript (CommonJS)
- **Utilities:** `dotenv` (Environment Variables), `cors` (Cross-Origin Resource Sharing), `nodemon` (Development Auto-reload)

---

## 📁 Project Structure

```text
WEB-EVENT MANAGEMENT/
├── config/
│   └── database.js          # MongoDB Atlas connection setup
├── controllers/
│   └── eventController.js   # Request handling & business logic for CRUD operations
├── models/
│   └── Event.js             # Mongoose schema and model for Events
├── routes/
│   └── eventRoutes.js       # Express routes mapping HTTP verbs to controllers
├── .env                     # Local environment variables (excluded from git)
├── .env.example             # Template for required environment variables
├── .gitignore               # Excludes sensitive files and node_modules
├── app.js                   # Express application setup, middlewares, and routes
├── server.js                # Application entrypoint & HTTP server listener
├── package.json             # Project dependencies and npm scripts
└── README.md                # Project documentation & Postman guide
```

---

## 📋 Event Model Schema

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | String | Yes | Name of the event |
| `description` | String | Yes | Details about the event |
| `date` | Date | Yes | Date of the event (ISO or YYYY-MM-DD) |
| `time` | String | Yes | Time of the event (e.g., `10:00 AM`) |
| `venue` | String | Yes | Location or room name |
| `category` | String | Yes | Category (e.g., `Technical`, `Cultural`, `Sports`) |
| `organizer` | String | Yes | Club, department, or person organizing |
| `createdAt` | Date | Auto | Timestamp of creation (Mongoose timestamps) |
| `updatedAt` | Date | Auto | Timestamp of last update (Mongoose timestamps) |

---

## 🚀 Getting Started

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16.x or newer installed)
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account (or local MongoDB)

### 2. Install Dependencies
In the project root directory, run:
```bash
npm install
```

### 3. Configure Environment Variables
1. Check the `.env` file in the project root. (You can also refer to `.env.example`).
2. Set your desired port and your MongoDB Atlas connection string:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-address>/eventhub?retryWrites=true&w=majority
```

#### How to Obtain Your MongoDB Atlas Connection String:
1. Log into [MongoDB Atlas](https://cloud.mongodb.com/).
2. Create a free **M0 Shared Cluster** if you haven't already.
3. Under **Security** > **Database Access**, create a database user (note down the username and password).
4. Under **Security** > **Network Access**, click **Add IP Address** and choose **Allow Access from Anywhere** (`0.0.0.0/0`) for development.
5. In your cluster dashboard, click **Connect** > **Drivers** (Node.js).
6. Copy the connection string and replace `<username>` and `<password>` with your database user credentials.
7. Paste this string as `MONGO_URI` in `.env`.

### 4. Run the Server

- **Production Mode:**
  ```bash
  npm start
  ```
- **Development Mode (with auto-restart via nodemon):**
  ```bash
  npm run dev
  ```

Once started, the console will display:
```text
===============================================
🚀 EventHub Server running on port 5000
📍 Local URL: http://localhost:5000
🩺 Health check: http://localhost:5000/api/health
📌 Events API: http://localhost:5000/api/events
===============================================
```

---

## 🌐 API Endpoints Reference

| Method | Endpoint | Description | Status Code |
|---|---|---|---|
| `GET` | `/` | Root Welcome & API Status | `200 OK` |
| `GET` | `/api/health` | Server Health Check | `200 OK` |
| `POST` | `/api/events` | Create a new event | `201 Created` |
| `GET` | `/api/events` | Fetch all events (sorted latest first) | `200 OK` |
| `GET` | `/api/events/:id` | Fetch a single event by MongoDB ID | `200 OK` / `404 Not Found` |
| `PUT` | `/api/events/:id` | Update an existing event by ID | `200 OK` / `404 Not Found` |
| `DELETE` | `/api/events/:id` | Delete an event by ID | `200 OK` / `404 Not Found` |

---

## 📦 Sample Requests & Responses

### 1. Health Check
- **Endpoint:** `GET http://localhost:5000/api/health`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "message": "EventHub API is running smoothly",
  "status": "healthy",
  "timestamp": "2026-11-02T16:14:20.633Z"
}
```

---

### 2. Create Event
- **Endpoint:** `POST http://localhost:5000/api/events`
- **Headers:** `Content-Type: application/json`
- **Request Body:**
```json
{
  "title": "Hackathon 2026",
  "description": "24-hour inter-college coding challenge and innovation marathon.",
  "date": "2026-12-15",
  "time": "09:00 AM",
  "venue": "Main Campus Auditorium Hall B",
  "category": "Technology",
  "organizer": "Department of Computer Science"
}
```
- **Response (`201 Created`):**
```json
{
  "success": true,
  "message": "Event created successfully",
  "data": {
    "_id": "67265eb4901f4c3ab1e01234",
    "title": "Hackathon 2026",
    "description": "24-hour inter-college coding challenge and innovation marathon.",
    "date": "2026-12-15T00:00:00.000Z",
    "time": "09:00 AM",
    "venue": "Main Campus Auditorium Hall B",
    "category": "Technology",
    "organizer": "Department of Computer Science",
    "createdAt": "2026-11-02T16:20:00.000Z",
    "updatedAt": "2026-11-02T16:20:00.000Z",
    "__v": 0
  }
}
```

---

### 3. Get All Events
- **Endpoint:** `GET http://localhost:5000/api/events`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "67265eb4901f4c3ab1e01234",
      "title": "Hackathon 2026",
      "description": "24-hour inter-college coding challenge and innovation marathon.",
      "date": "2026-12-15T00:00:00.000Z",
      "time": "09:00 AM",
      "venue": "Main Campus Auditorium Hall B",
      "category": "Technology",
      "organizer": "Department of Computer Science",
      "createdAt": "2026-11-02T16:20:00.000Z",
      "updatedAt": "2026-11-02T16:20:00.000Z"
    }
  ]
}
```

---

### 4. Get Event By ID
- **Endpoint:** `GET http://localhost:5000/api/events/67265eb4901f4c3ab1e01234`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "data": {
    "_id": "67265eb4901f4c3ab1e01234",
    "title": "Hackathon 2026",
    "description": "24-hour inter-college coding challenge and innovation marathon.",
    "date": "2026-12-15T00:00:00.000Z",
    "time": "09:00 AM",
    "venue": "Main Campus Auditorium Hall B",
    "category": "Technology",
    "organizer": "Department of Computer Science",
    "createdAt": "2026-11-02T16:20:00.000Z",
    "updatedAt": "2026-11-02T16:20:00.000Z"
  }
}
```

---

### 5. Update Event
- **Endpoint:** `PUT http://localhost:5000/api/events/67265eb4901f4c3ab1e01234`
- **Headers:** `Content-Type: application/json`
- **Request Body (Partial or Complete update):**
```json
{
  "venue": "Innovation Hub - 3rd Floor",
  "time": "10:30 AM"
}
```
- **Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Event updated successfully",
  "data": {
    "_id": "67265eb4901f4c3ab1e01234",
    "title": "Hackathon 2026",
    "description": "24-hour inter-college coding challenge and innovation marathon.",
    "date": "2026-12-15T00:00:00.000Z",
    "time": "10:30 AM",
    "venue": "Innovation Hub - 3rd Floor",
    "category": "Technology",
    "organizer": "Department of Computer Science",
    "createdAt": "2026-11-02T16:20:00.000Z",
    "updatedAt": "2026-11-02T16:25:00.000Z"
  }
}
```

---

### 6. Delete Event
- **Endpoint:** `DELETE http://localhost:5000/api/events/67265eb4901f4c3ab1e01234`
- **Response (`200 OK`):**
```json
{
  "success": true,
  "message": "Event deleted successfully",
  "data": {
    "_id": "67265eb4901f4c3ab1e01234",
    "title": "Hackathon 2026"
  }
}
```

---

## 🧪 Postman Testing Guide

Follow this step-by-step workflow to test the API using [Postman](https://www.postman.com/):

### Step 1: Check Server Health
1. Open Postman and click **New Request**.
2. Select **GET** method and enter:
   `http://localhost:5000/api/health`
3. Click **Send**.
4. **Expected Result:** Status `200 OK` and JSON response with `"status": "healthy"`.

### Step 2: Create a New Event
1. Open a new tab in Postman.
2. Select **POST** method and enter:
   `http://localhost:5000/api/events`
3. Navigate to the **Headers** tab:
   - Key: `Content-Type`
   - Value: `application/json`
4. Navigate to the **Body** tab, select **raw**, and set format to **JSON**:
   ```json
   {
     "title": "Annual Science Fair",
     "description": "Exhibition of student science and robotics projects.",
     "date": "2026-11-20",
     "time": "10:00 AM",
     "venue": "College Exhibition Grounds",
     "category": "Science",
     "organizer": "Science & Tech Club"
   }
   ```
5. Click **Send**.
6. **Expected Result:** Status `201 Created`. Copy the generated `_id` from the response (e.g., `"67265eb4901f4c3ab1e01234"`).

### Step 3: View All Events
1. Create a request with **GET** method:
   `http://localhost:5000/api/events`
2. Click **Send**.
3. **Expected Result:** Status `200 OK` with an array of events including the one created in Step 2.

### Step 4: View a Single Event by ID
1. Create a request with **GET** method:
   `http://localhost:5000/api/events/<PASTE_YOUR_EVENT_ID_HERE>`
2. Click **Send**.
3. **Expected Result:** Status `200 OK` with details of the specific event.
4. *(Negative test)*: Change a few characters in the ID to test 404 handling (`Event not found`).

### Step 5: Update the Event
1. Create a request with **PUT** method:
   `http://localhost:5000/api/events/<PASTE_YOUR_EVENT_ID_HERE>`
2. In **Body** > **raw** > **JSON**, enter:
   ```json
   {
     "venue": "Main Auditorium - Seminar Hall 1",
     "time": "11:30 AM"
   }
   ```
3. Click **Send**.
4. **Expected Result:** Status `200 OK` with the updated venue and time reflected in the response data.

### Step 6: Delete the Event
1. Create a request with **DELETE** method:
   `http://localhost:5000/api/events/<PASTE_YOUR_EVENT_ID_HERE>`
2. Click **Send**.
3. **Expected Result:** Status `200 OK` with `"message": "Event deleted successfully"`.

---

## 🎓 College Assignment & Viva Talking Points

- **MVC / Modular Architecture:** The project separates database configuration (`config/`), data modeling (`models/`), request routing (`routes/`), and business logic (`controllers/`) for clean maintainability and scalability.
- **RESTful Principles:** Standard HTTP verbs (`GET`, `POST`, `PUT`, `DELETE`) map to CRUD actions, returning appropriate HTTP status codes (`200`, `201`, `400`, `404`, `503`, `500`).
- **Data Validation & Sanitization:** Schema validation ensures required fields are enforced at both application and database layers.
- **Security & Hygiene:** Sensitive credentials are isolated via `.env` and kept out of version control with `.gitignore`.
