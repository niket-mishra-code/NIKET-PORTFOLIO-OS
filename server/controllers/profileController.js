import Profile from '../models/Profile.js';

const ALLOWED_FIELDS = [
  'name',
  'role',
  'location',
  'phone',
  'email',
  'linkedin',
  'github',
  'summary',
  'resumeUrl',
];

function pickProfileFields(body = {}) {
  const data = {};
  for (const field of ALLOWED_FIELDS) {
    if (body[field] !== undefined) {
      data[field] = body[field];
    }
  }
  return data;
}

export async function getProfile(_req, res, next) {
  try {
    const profile = await Profile.findOne().sort({ updatedAt: -1 });
    if (!profile) {
      return res.status(404).json({ error: 'Profile not found. Run seed script or create one.' });
    }
    return res.json(profile);
  } catch (err) {
    return next(err);
  }
}

export async function createProfile(req, res, next) {
  try {
    const existing = await Profile.findOne();
    if (existing) {
      return res.status(409).json({
        error: 'Profile already exists. Use PUT /api/profile to update it.',
        profile: existing,
      });
    }
    const profile = await Profile.create(pickProfileFields(req.body));
    return res.status(201).json(profile);
  } catch (err) {
    return next(err);
  }
}

export async function updateProfile(req, res, next) {
  try {
    const updates = pickProfileFields(req.body);
    const { id } = req.params;

    const profile = id
      ? await Profile.findByIdAndUpdate(id, updates, { new: true, runValidators: true })
      : await Profile.findOneAndUpdate({}, updates, {
          new: true,
          upsert: true,
          runValidators: true,
        });

    if (!profile) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.json(profile);
  } catch (err) {
    return next(err);
  }
}

export async function deleteProfile(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = id
      ? await Profile.findByIdAndDelete(id)
      : await Profile.findOneAndDelete({});

    if (!deleted) {
      return res.status(404).json({ error: 'Profile not found' });
    }
    return res.json({ message: 'Profile deleted', deleted });
  } catch (err) {
    return next(err);
  }
}
