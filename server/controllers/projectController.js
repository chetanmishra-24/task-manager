import Project from '../models/Project.js';
import Task from '../models/Task.js';

export const createProject = async (req, res, next) => {
  try {
    const { title, description, deadline, members } = req.body;
    if (!title) {
      return res.status(400).json({ message: 'Title is required' });
    }

    const project = await Project.create({
      title,
      description,
      deadline,
      members,
      createdBy: req.user._id
    });

    res.status(201).json(project);
  } catch (error) {
    next(error);
  }
};

export const getProjects = async (req, res, next) => {
  try {
    // Return all projects if admin, otherwise only projects they are member of or created
    let query = {};
    if (req.user.role !== 'admin' && req.user.role !== 'manager') {
       query = { $or: [{ members: req.user._id }, { createdBy: req.user._id }] };
    }

    const projects = await Project.find(query)
      .populate('members', 'name email')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id)
      .populate('members', 'name email')
      .populate('createdBy', 'name email');
    
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    next(error);
  }
}

export const updateProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!project) return res.status(404).json({ message: 'Project not found' });
    res.json(project);
  } catch (error) {
    next(error);
  }
};

export const deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: 'Project not found' });
    
    await Task.deleteMany({ project: project._id });
    await project.deleteOne();
    
    res.json({ message: 'Project removed' });
  } catch (error) {
    next(error);
  }
};
