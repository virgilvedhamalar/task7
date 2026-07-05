# Full-Stack Personal Portfolio Website with MongoDB Backend

A modern, fast, and fully responsive **Personal Portfolio Website** designed for software engineers. This project integrates a vanilla HTML5/CSS3/JavaScript frontend with a full-featured **Node.js + Express.js backend** and **MongoDB (using Mongoose)** database persistence.

This project is built with a modular, scalable architecture, optimized for clean code standards (ES6 syntax, Async/Await), proper validation, and reliable fallback layers.

---

## 🚀 Tech Stack

### Frontend
- **HTML5** & **Tailwind CSS v3** (Utility-first styling & layout design)
- **Vanilla JavaScript (ES6)** (Fetch API pipelines, dynamic DOM updates, animations, and validation)
- **Lucide Icons** (Consistent SVG iconography)
- **Custom CSS3 Animations** (Typing carousels, floating cards, glowing gradients, drawer mechanics)

### Backend
- **Node.js** (Javascript runtime environment)
- **Express.js** (REST API routing, middle-tier controller pipelines, static asset rendering)
- **CORS** (Secure cross-origin header allowance)
- **Dotenv** (Environment variables configuration)

### Database
- **MongoDB** & **Mongoose** (Data Schema modelling, validation rules, collection querying)
- **Dual-Mode Failover Fallback Store** (In-memory/Local JSON storage layer that activates if MongoDB connection is not configured or offline, keeping the app 100% active and testable in preview environments).

---

## 📁 Project Directory Structure

The project has been organized strictly according to standard architectural guidelines:

```text
portfolio/
├── client/
│   ├── index.html          # Responsive landing template (Home, About, Skills, Projects, Contact)
│   ├── css/
│   │   └── style.css       # Typography, scrollbars, glowing radial backgrounds, animations
│   ├── js/
│   │   └── main.js         # Navigation, typing loop, validation counters, Fetch API handlers
│   └── images/
│
└── server/
    ├── server.js           # Master entry point. Loads configs, connects DB, routes, serves static assets
    ├── config/
    │   └── db.js           # Database connector (MongoDB with automatic JSON file fallback)
    ├── models/
    │   ├── Project.js      # Mongoose Schema: Project definitions & defaults
    │   └── Contact.js      # Mongoose Schema: Contact Form details & validation regex rules
    ├── routes/
    │   ├── projectRoutes.js # Route mappings for GET/POST /api/projects
    │   └── contactRoutes.js # Route mappings for GET/POST /api/contact
    ├── controllers/
    │   ├── projectController.js # Handles fetching & inserting projects (MongoDB or Fallback)
    │   └── contactController.js # Handles message inbox retrievals & new validations
    ├── middleware/
    │   └── errorHandler.js # Centralized Express error & validation mapper
    ├── package.json        # Node dependencies manifest & scripts (start, dev)
    └── .env                # Server configurations & MongoDB URI secret keys
```

---

## 🗄️ 1. MongoDB Database Schemas

The database structure uses Mongoose models to declare strict field types, default generators, and active format constraints.

### Collection 1: Contact Messages (`Contact` Model)
```javascript
const ContactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please add your name'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Please add your email'],
    match: [
      /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
      'Please add a valid email address'
    ]
  },
  subject: {
    type: String,
    required: [true, 'Please add a subject'],
    trim: true
  },
  message: {
    type: String,
    required: [true, 'Please add your message'],
    minlength: [20, 'Message must be at least 20 characters']
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
```

### Collection 2: Projects (`Project` Model)
```javascript
const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a project title'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Please add a project description']
  },
  technologies: {
    type: [String],
    required: [true, 'Please add technologies used for the project']
  },
  githubLink: {
    type: String,
    trim: true,
    default: ''
  },
  liveLink: {
    type: String,
    trim: true,
    default: ''
  },
  image: {
    type: String,
    default: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});
```

---

## 📡 2. REST API Endpoints Documentation

All requests and responses use standard JSON data format payloads and accurate HTTP Status Codes.

### A. Get All Projects
- **Endpoint**: `GET /api/projects`
- **Description**: Returns all projects, sorted by newest creation timestamp first.
- **HTTP Status Code**: `200 OK`
- **Response Format (JSON)**:
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "60c72b2f9b1d8b2bad000001",
      "title": "E-Commerce Platform",
      "description": "A full-stack e-commerce application with product catalog, cart management, and admin dashboard.",
      "technologies": ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      "githubLink": "https://github.com/example/ecommerce",
      "liveLink": "https://ecommerce-demo.example.com",
      "image": "https://images.unsplash.com/photo-1557821552-17105176677c",
      "createdAt": "2026-07-05T13:00:00.000Z"
    }
  ]
}
```

### B. Add New Project
- **Endpoint**: `POST /api/projects`
- **Description**: Registers a new project in the database.
- **HTTP Status Code**: `201 Created`
- **Request Body (JSON)**:
```json
{
  "title": "AI Weather App",
  "description": "Real-time weather application that provides detailed forecasts powered by machine learning models.",
  "technologies": "Vanilla JS, Node.js, Express, OpenWeather API",
  "githubLink": "https://github.com/example/ai-weather",
  "liveLink": "https://ai-weather.example.com",
  "image": "https://images.unsplash.com/photo-1592210454359-9043f067919b"
}
```
- **Response Format (JSON)**:
```json
{
  "success": true,
  "message": "Project created successfully in MongoDB",
  "data": {
    "_id": "60c72b2f9b1d8b2bad000004",
    "title": "AI Weather App",
    "description": "Real-time weather application that provides detailed forecasts powered by machine learning models.",
    "technologies": ["Vanilla JS", "Node.js", "Express", "OpenWeather API"],
    "githubLink": "https://github.com/example/ai-weather",
    "liveLink": "https://ai-weather.example.com",
    "image": "https://images.unsplash.com/photo-1592210454359-9043f067919b",
    "createdAt": "2026-07-05T13:10:00.000Z"
  }
}
```

### C. Get All Contact Messages
- **Endpoint**: `GET /api/contact`
- **Description**: Returns all received contact submissions (Admin use).
- **HTTP Status Code**: `200 OK`
- **Response Format (JSON)**:
```json
{
  "success": true,
  "count": 1,
  "data": [
    {
      "_id": "60c72b2f9b1d8b2bad000002",
      "name": "Jane Smith",
      "email": "janesmith@example.com",
      "subject": "Collaboration Opportunity",
      "message": "Hi there, I loved looking at your projects! I would love to discuss a potential full-stack developer role at our company.",
      "createdAt": "2026-07-05T13:02:15.000Z"
    }
  ]
}
```

### D. Submit Contact Message
- **Endpoint**: `POST /api/contact`
- **Description**: Validates input formats and stores message details.
- **HTTP Status Code**: `201 Created`
- **Request Body (JSON)**:
```json
{
  "name": "John Doe",
  "email": "johndoe@example.com",
  "subject": "Project Proposal",
  "message": "Hello, I have a fantastic full-stack development project and would love to collaborate with you on it."
}
```
- **Response Format (JSON)**:
```json
{
  "success": true,
  "message": "Message stored successfully in MongoDB",
  "data": {
    "_id": "60c72b2f9b1d8b2bad000003",
    "name": "John Doe",
    "email": "johndoe@example.com",
    "subject": "Project Proposal",
    "message": "Hello, I have a fantastic full-stack development project and would love to collaborate with you on it.",
    "createdAt": "2026-07-05T13:05:00.000Z"
  }
}
```

---

## 🛠️ 3. Setup & Installation Instructions

Follow these steps to run the complete project locally on your machine:

### Prerequisites
- [Node.js](https://nodejs.org) (v18 or higher)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) running locally, or a free [MongoDB Atlas Cloud Database](https://www.mongodb.com/cloud/atlas)

### Steps

1. **Clone the repository** (or download and extract the ZIP):
   ```bash
   git clone <your-repository-url>
   cd portfolio
   ```

2. **Backend Setup & Package Installation**:
   Navigate to the server directory:
   ```bash
   cd server
   npm install
   ```

3. **Configure Environment Variables**:
   In the `/server` directory, create a `.env` file (or rename `.env.example`):
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```
   *(If using MongoDB Atlas, replace `mongodb://localhost:27017/portfolio` with your full connection string containing your database username and password).*

4. **Launch the Server (Development mode with nodemon)**:
   ```bash
   npm run dev
   ```
   You will see console logs confirming the server has started and connected successfully:
   ```text
   Connecting to MongoDB...
   MongoDB successfully connected!
   =========================================
   Server successfully started!
   Running on: http://localhost:3000
   Serving client assets from: <path>/portfolio/client
   =========================================
   ```

5. **Access the Website**:
   Open your browser and navigate to: **`http://localhost:3000`**

---

## 🧪 4. Postman API Testing Instructions & Raw Configurations

To test endpoints directly without a browser, import this environment-free setup inside Postman:

### Test 1: POST /api/contact (Store Message)
- **Method**: `POST`
- **URL**: `http://localhost:3000/api/contact`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "name": "David Miller",
  "email": "david.miller@example.com",
  "subject": "Freelance Consultation",
  "message": "Hey Alex, I have a customized full-stack portal requirement that needs clean UI design. Can you help?"
}
```

### Test 2: GET /api/contact (Retrieve Messages)
- **Method**: `GET`
- **URL**: `http://localhost:3000/api/contact`

### Test 3: POST /api/projects (Create Custom Project)
- **Method**: `POST`
- **URL**: `http://localhost:3000/api/projects`
- **Headers**: `Content-Type: application/json`
- **Body (raw JSON)**:
```json
{
  "title": "Crypto Portfolio Tracker",
  "description": "Visual dashboard representing live crypto asset valuation timelines, with historical chart analysis.",
  "technologies": "React, Node.js, Mongoose, Chart.js",
  "githubLink": "https://github.com/example/crypto-tracker",
  "liveLink": "https://crypto-demo.example.com",
  "image": "https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=800&auto=format&fit=crop&q=60"
}
```

---

## 📊 5. Dynamic Sample Seeding Data for Testing

If MongoDB connection starts with no entries, the backend database engine automatically initializes the database collections with these clean records so that everything displays beautifully out-of-the-box!

### Projects Collection Mock Seed
```json
[
  {
    "title": "E-Commerce Platform",
    "description": "A full-stack e-commerce application with product catalog, cart management, stripe checkout, and admin dashboard.",
    "technologies": ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
    "githubLink": "https://github.com/example/ecommerce",
    "liveLink": "https://ecommerce-demo.example.com",
    "image": "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=60"
  },
  {
    "title": "AI Chat Application",
    "description": "Real-time AI assistant chat application integrated with Gemini models, featuring chat history, markdown rendering, and audio transcription.",
    "technologies": ["React", "Node.js", "Gemini API", "Tailwind CSS", "WebSockets"],
    "githubLink": "https://github.com/example/ai-chat",
    "liveLink": "https://ai-chat-demo.example.com",
    "image": "https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&auto=format&fit=crop&q=60"
  }
]
```

---

## 📸 6. Screenshots Guide (For Internship Submission)

Take screenshots of the following pages/elements inside your live browser or API tester to complete your submission criteria:

1. **Responsive Website**:
   - Shrink the browser window or use Chrome DevTools Mobile View (iPhone/Pixel mode) to capture the beautiful collapsed burger navigation menu and stack-aligned grid cards.
2. **Contact Form Submission**:
   - Fill out the form in the **Contact Section** with values that satisfy the client-side validation requirements. Click "Send Message" to see the "Stored in Database!" success card.
3. **MongoDB database with stored records**:
   - Open MongoDB Compass or your Atlas database console, open the `portfolio` database, click on the `contacts` or `projects` collection, and capture the stored JSON records.
4. **GET API Response**:
   - Open the **Admin Inbox Drawer** inside the app (or execute `GET http://localhost:3000/api/contact` in Postman) to show the JSON list containing the submitted contact form record.
5. **POST API Response**:
   - Use the **Add New Project modal** inside the app (or execute `POST http://localhost:3000/api/projects` in Postman) to show the success message and returned JSON project schema object with generated `_id`.
