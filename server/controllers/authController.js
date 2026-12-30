import crypto from 'crypto';
import jwt from 'jsonwebtoken';

const TOKEN_TTL = '24h';

function timingSafeEqualString(a, b) {
  const hashA = crypto.createHash('sha256').update(String(a)).digest();
  const hashB = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function loginAdmin(req, res) {
  const adminPassword = process.env.ADMIN_PASSWORD;
  const jwtSecret = process.env.JWT_SECRET;

  if (!adminPassword || !jwtSecret) {
    return res.status(500).json({
      error: 'Server misconfiguration: ADMIN_PASSWORD and JWT_SECRET must be set in .env',
    });
  }

  const { password } = req.body || {};
  if (typeof password !== 'string' || password.length === 0) {
    return res.status(400).json({ error: 'Password is required' });
  }

  if (!timingSafeEqualString(password, adminPassword)) {
    return res.status(401).json({ error: 'Invalid password' });
  }

  const token = jwt.sign({ role: 'admin' }, jwtSecret, { expiresIn: TOKEN_TTL });

  return res.json({
    token,
    role: 'admin',
    expiresIn: TOKEN_TTL,
  });
}

export async function verifySession(req, res) {
  return res.json({
    valid: true,
    role: req.admin?.role || 'admin',
    exp: req.admin?.exp,
  });
}
