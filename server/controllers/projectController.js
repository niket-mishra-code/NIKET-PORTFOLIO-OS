import Project from '../models/Project.js';

const ALLOWED_FIELDS = [
  'title',
  'type',
  'techStack',
  'description',
  'github',
  'liveUrl',
  'order',
];

function pickProjectFields(body = {}) {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }
  return data;
}

export async function getProjects(_req, res, next) {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 });
    return res.json(projects);
  } catch (err) {
    return next(err);
  }
}

export async function getProjectById(req, res, next) {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json(project);
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const project = await Project.create(pickProjectFields(req.body));
    return res.status(201).json(project);
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, pickProjectFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json(project);
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const deleted = await Project.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Project not found' });
    }
    return res.json({ message: 'Project deleted', deleted });
  } catch (err) {
    return next(err);
  }
}
