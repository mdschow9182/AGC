import { supabase } from '../config/supabase.js';

export const authenticate = async (req, res, next) => {
  const authHeader = req.header('authorization') || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;

  if (!token) {
    return res.status(401).json({ error: 'Authentication token is required.' });
  }

  if (!supabase) {
    return res.status(503).json({ error: 'Supabase is not configured for authentication.' });
  }

  const { data, error } = await supabase.auth.getUser(token);

  if (error || !data?.user) {
    return res.status(401).json({ error: 'Invalid or expired token.' });
  }

  req.user = {
    ...data.user,
    role: data.user.user_metadata?.role || 'viewer',
  };

  next();
};

export const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ error: 'Authentication required.' });
  }

  const userRole = req.user.role?.toLowerCase() || 'viewer';
  const allowedRoles = roles.map(r => r.toLowerCase());

  if (!allowedRoles.includes(userRole)) {
    return res.status(403).json({ error: 'Insufficient permissions.' });
  }

  next();
};
