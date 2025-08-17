const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

// Middleware to verify JWT token
const authenticateToken = async (req, res, next) => {
  try {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
      return res.status(401).json({
        status: 'error',
        message: 'Access token is required'
      });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user information from database
    const [users] = await pool.execute(
      'SELECT id, name, status, role_id FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'User not found'
      });
    }

    const user = users[0];

    // Check if user is active
    if (user.status !== 'active') {
      return res.status(401).json({
        status: 'error',
        message: 'User account is not active'
      });
    }

    // Get role information
    const [roles] = await pool.execute(
      'SELECT name FROM roles WHERE id = ?',
      [user.role_id]
    );

    // Add user info to request object
    req.user = {
      id: user.id,
      name: user.name,
      status: user.status,
      role: roles.length > 0 ? roles[0].name : null
    };

    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        status: 'error',
        message: 'Invalid token'
      });
    } else if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        status: 'error',
        message: 'Token expired'
      });
    } else {
      console.error('Auth middleware error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Authentication failed'
      });
    }
  }
};

// Middleware to check if user has required role
const requireRole = (requiredRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        status: 'error',
        message: 'Authentication required'
      });
    }

    // Convert to array if single role
    const roles = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        status: 'error',
        message: 'Insufficient permissions'
      });
    }

    next();
  };
};

// Middleware to check if user is admin
const requireAdmin = requireRole('admin');

// Middleware to check if user is admin or manager
const requireAdminOrManager = requireRole(['admin', 'manager']);

// Middleware to check if user can access resource
const canAccessResource = (resourceType) => {
  return async (req, res, next) => {
    try {
      if (req.user.role === 'admin') {
        return next(); // Admin can access everything
      }

      const resourceId = req.params.id || req.body.id;
      if (!resourceId) {
        return next();
      }

      let query = '';
      let params = [];

      switch (resourceType) {
        case 'center':
          query = `
            SELECT c.id FROM centers c
            INNER JOIN staff s ON s.center_id = c.id
            WHERE c.id = ? AND s.user_id = ?
          `;
          params = [resourceId, req.user.id];
          break;

        case 'project':
          query = `
            SELECT p.id FROM projects p
            INNER JOIN centers c ON p.center_id = c.id
            INNER JOIN staff s ON s.center_id = c.id
            WHERE p.id = ? AND s.user_id = ?
          `;
          params = [resourceId, req.user.id];
          break;

        case 'staff':
          query = `
            SELECT s.id FROM staff s
            WHERE s.id = ? AND s.user_id = ?
          `;
          params = [resourceId, req.user.id];
          break;

        default:
          return next();
      }

      const [results] = await pool.execute(query, params);
      
      if (results.length === 0 && req.user.role !== 'manager') {
        return res.status(403).json({
          status: 'error',
          message: 'Access denied to this resource'
        });
      }

      next();
    } catch (error) {
      console.error('Resource access check error:', error);
      return res.status(500).json({
        status: 'error',
        message: 'Failed to check resource access'
      });
    }
  };
};

module.exports = {
  authenticateToken,
  requireRole,
  requireAdmin,
  requireAdminOrManager,
  canAccessResource
}; 