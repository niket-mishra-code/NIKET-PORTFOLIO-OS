import Education from '../models/Education.js';

const ALLOWED_FIELDS = ['institution', 'degree', 'score', 'period', 'location', 'order'];

function pickEducationFields(body = {}) {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }
  return data;
}

export async function getEducation(_req, res, next) {
  try {
    const entries = await Education.find().sort({ order: 1, createdAt: 1 });
    return res.json(entries);
  } catch (err) {
    return next(err);
  }
}

export async function getEducationById(req, res, next) {
  try {
    const entry = await Education.findById(req.params.id);
    if (!entry) {
      return res.status(404).json({ error: 'Education entry not found' });
    }
    return res.json(entry);
  } catch (err) {
    return next(err);
  }
}

export async function createEducation(req, res, next) {
  try {
    const entry = await Education.create(pickEducationFields(req.body));
    return res.status(201).json(entry);
  } catch (err) {
    return next(err);
  }
}

export async function updateEducation(req, res, next) {
  try {
    const entry = await Education.findByIdAndUpdate(
      req.params.id,
      pickEducationFields(req.body),
      { new: true, runValidators: true }
    );
    if (!entry) {
      return res.status(404).json({ error: 'Education entry not found' });
    }
    return res.json(entry);
  } catch (err) {
    return next(err);
  }
}

export async function deleteEducation(req, res, next) {
  try {
    const deleted = await Education.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Education entry not found' });
    }
    return res.json({ message: 'Education entry deleted', deleted });
  } catch (err) {
    return next(err);
  }
}
