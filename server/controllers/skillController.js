import Skill from '../models/Skill.js';

const ALLOWED_FIELDS = ['name', 'category', 'order'];

function pickSkillFields(body = {}) {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }
  return data;
}

export async function getSkills(req, res, next) {
  try {
    const filter = {};
    if (req.query.category) {
      filter.category = String(req.query.category).toLowerCase().trim();
    }
    const skills = await Skill.find(filter).sort({ category: 1, order: 1, createdAt: 1 });
    return res.json(skills);
  } catch (err) {
    return next(err);
  }
}

export async function getSkillById(req, res, next) {
  try {
    const skill = await Skill.findById(req.params.id);
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    return res.json(skill);
  } catch (err) {
    return next(err);
  }
}

export async function createSkill(req, res, next) {
  try {
    const skill = await Skill.create(pickSkillFields(req.body));
    return res.status(201).json(skill);
  } catch (err) {
    return next(err);
  }
}

export async function updateSkill(req, res, next) {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, pickSkillFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!skill) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    return res.json(skill);
  } catch (err) {
    return next(err);
  }
}

export async function deleteSkill(req, res, next) {
  try {
    const deleted = await Skill.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Skill not found' });
    }
    return res.json({ message: 'Skill deleted', deleted });
  } catch (err) {
    return next(err);
  }
}
