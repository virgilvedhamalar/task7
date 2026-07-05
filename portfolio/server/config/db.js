import mongoose from 'mongoose';
import fs from 'fs/promises';
import path from 'path';

let mongoConnected = false;

// Fallback JSON database file paths
const DATA_DIR = path.join(process.cwd(), 'portfolio', 'server', 'data');
const PROJECTS_FILE = path.join(DATA_DIR, 'projects.json');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');

// Ensure database directory and default files exist for fallback mode
async function initFallbackDb() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    
    try {
      await fs.access(PROJECTS_FILE);
    } catch {
      // Seed default projects if the file doesn't exist
      const defaultProjects = [
        {
          id: '1',
          title: 'E-Commerce Platform',
          description: 'A full-stack e-commerce application with product catalog, cart management, stripe checkout, and admin dashboard.',
          technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
          githubLink: 'https://github.com/example/ecommerce',
          liveLink: 'https://ecommerce-demo.example.com',
          image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&auto=format&fit=crop&q=60',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'AI Chat Application',
          description: 'Real-time AI assistant chat application integrated with Gemini models, featuring chat history, markdown rendering, and audio transcription.',
          technologies: ['React', 'Node.js', 'Gemini API', 'Tailwind CSS', 'WebSockets'],
          githubLink: 'https://github.com/example/ai-chat',
          liveLink: 'https://ai-chat-demo.example.com',
          image: 'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=800&auto=format&fit=crop&q=60',
          createdAt: new Date(Date.now() - 86400000).toISOString()
        },
        {
          id: '3',
          title: 'Task Management System',
          description: 'A visual kanban board task organizer with drag-and-drop support, user collaboration, subtasks, and analytics charts.',
          technologies: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'MongoDB'],
          githubLink: 'https://github.com/example/task-manager',
          liveLink: 'https://task-manager-demo.example.com',
          image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&auto=format&fit=crop&q=60',
          createdAt: new Date(Date.now() - 172800000).toISOString()
        }
      ];
      await fs.writeFile(PROJECTS_FILE, JSON.stringify(defaultProjects, null, 2));
    }

    try {
      await fs.access(MESSAGES_FILE);
    } catch {
      // Seed default contact messages
      const defaultMessages = [
        {
          id: '1',
          name: 'Jane Smith',
          email: 'janesmith@example.com',
          subject: 'Collaboration Opportunity',
          message: 'Hi there, I loved looking at your projects! I would love to discuss a potential full-stack developer role at our company.',
          createdAt: new Date().toISOString()
        }
      ];
      await fs.writeFile(MESSAGES_FILE, JSON.stringify(defaultMessages, null, 2));
    }
  } catch (err) {
    console.error('Error initializing local fallback database directory:', err);
  }
}

export const connectDB = async () => {
  await initFallbackDb();
  
  const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/portfolio';
  
  try {
    // Set connection options
    const options = {
      serverSelectionTimeoutMS: 2000, // Wait 2 seconds before failing
    };
    
    console.log(`Connecting to MongoDB...`);
    await mongoose.connect(mongoURI, options);
    mongoConnected = true;
    console.log('MongoDB successfully connected!');
  } catch (error) {
    console.log('\n=========================================');
    console.log('WARNING: MongoDB connection failed or URI is not configured.');
    console.log('Falling back to safe, file-based JSON storage mode.');
    console.log('This keeps the portfolio app 100% functional inside AI Studio!');
    console.log('When running in production with MongoDB, set MONGODB_URI.');
    console.log('=========================================\n');
    mongoConnected = false;
  }
};

export const isConnected = () => mongoConnected;

// Local JSON file queries for fallback mode
export const getLocalProjects = async () => {
  try {
    const data = await fs.readFile(PROJECTS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

export const addLocalProject = async (project) => {
  try {
    const projects = await getLocalProjects();
    const newProject = {
      _id: Math.random().toString(36).substring(2, 11),
      ...project,
      createdAt: new Date().toISOString()
    };
    projects.unshift(newProject);
    await fs.writeFile(PROJECTS_FILE, JSON.stringify(projects, null, 2));
    return newProject;
  } catch (error) {
    console.error('Failed to add project to local fallback store:', error);
    throw error;
  }
};

export const getLocalMessages = async () => {
  try {
    const data = await fs.readFile(MESSAGES_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
};

export const addLocalMessage = async (message) => {
  try {
    const messages = await getLocalMessages();
    const newMessage = {
      _id: Math.random().toString(36).substring(2, 11),
      ...message,
      createdAt: new Date().toISOString()
    };
    messages.unshift(newMessage);
    await fs.writeFile(MESSAGES_FILE, JSON.stringify(messages, null, 2));
    return newMessage;
  } catch (error) {
    console.error('Failed to add message to local fallback store:', error);
    throw error;
  }
};
