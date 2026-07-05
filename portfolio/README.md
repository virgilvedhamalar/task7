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

### C. Get All Contact Messages
- **Endpoint**: `GET /api/contact`
- **HTTP Status Code**: `200 OK`

### D. Submit Contact Message
- **Endpoint**: `POST /api/contact`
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

---

## 🛠️ 3. Setup & Installation Instructions

Follow these steps to run the complete project locally on your machine:

1. **Backend Setup & Package Installation**:
   Navigate to the server directory:
   ```bash
   cd server
   npm install
   ```

2. **Configure Environment Variables**:
   In the `/server` directory, create a `.env` file:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/portfolio
   ```

3. **Launch the Server (Development mode)**:
   ```bash
   npm run dev
   ```

4. **Access the Website**:
   Open your browser and navigate to: **`http://localhost:3000`**
