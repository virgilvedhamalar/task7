import Project from '../models/Project.js';
import { isConnected, getLocalProjects, addLocalProject } from '../config/db.js';

/**
 * @desc    Get all projects
 * @route   GET /api/projects
 * @access  Public
 */
export const getProjects = async (req, res, next) => {
  try {
    if (isConnected()) {
      const projects = await Project.find().sort({ createdAt: -1 });
      return res.status(200).json({
        success: true,
        count: projects.length,
        data: projects
      });
    } else {
      const projects = await getLocalProjects();
      return res.status(200).json({
        success: true,
        count: projects.length,
        data: projects,
        database: 'Local Fallback Storage (Mongoose connection inactive)'
      });
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Create a new project
 * @route   POST /api/projects
 * @access  Public
 */
export const createProject = async (req, res, next) => {
  try {
    const { title, description, technologies, githubLink, liveLink, image } = req.body;

    // Server-side validation
    if (!title || !description || !technologies) {
      return res.status(400).json({
        success: false,
        error: 'Please provide project title, description, and technologies'
      });
    }

    // Process technologies as an array of trimmed strings
    let processedTechnologies = [];
    if (Array.isArray(technologies)) {
      processedTechnologies = technologies.map(tech => tech.trim());
    } else if (typeof technologies === 'string') {
      processedTechnologies = technologies.split(',').map(tech => tech.trim()).filter(Boolean);
    }

    const projectData = {
      title: title.trim(),
      description: description.trim(),
      technologies: processedTechnologies,
      githubLink: (githubLink || '').trim(),
      liveLink: (liveLink || '').trim(),
      image: (image || '').trim() || 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=60'
    };

    if (isConnected()) {
      const project = await Project.create(projectData);
      return res.status(201).json({
        success: true,
        message: 'Project created successfully in MongoDB',
        data: project
      });
    } else {
      const project = await addLocalProject(projectData);
      return res.status(201).json({
        success: true,
        message: 'Project created successfully in Local Fallback Storage',
        data: project
      });
    }
  } catch (error) {
    next(error);
  }
};
