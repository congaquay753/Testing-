const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, requireAdminOrManager } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const staffValidation = [
  body('user_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('User ID must be a positive integer'),
  body('gender')
    .isIn(['male', 'female', 'other'])
    .withMessage('Gender must be male, female, or other'),
  body('phone')
    .trim()
    .isLength({ min: 10, max: 20 })
    .withMessage('Phone number must be between 10 and 20 characters'),
  body('address')
    .trim()
    .isLength({ min: 5, max: 1000 })
    .withMessage('Address must be between 5 and 1000 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('center_id')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Center ID must be a positive integer')
];

// @route   GET /api/staff
// @desc    Get all staff with optional filtering and pagination
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      center_id = '',
      gender = '',
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const validSortFields = ['id', 'gender', 'center_id', 'created_at', 'updated_at'];
    const validSortOrders = ['ASC', 'DESC'];

    // Validate sort parameters
    if (!validSortFields.includes(sortBy)) {
      sortBy = 'created_at';
    }
    if (!validSortOrders.includes(sortOrder.toUpperCase())) {
      sortOrder = 'DESC';
    }

    // Build WHERE clause
    let whereClause = 'WHERE 1=1';
    let params = [];

    if (search) {
      whereClause += ' AND (s.phone LIKE ? OR s.address LIKE ? OR s.description LIKE ? OR u.name LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm, searchTerm);
    }

    if (center_id) {
      whereClause += ' AND s.center_id = ?';
      params.push(parseInt(center_id));
    }

    if (gender) {
      whereClause += ' AND s.gender = ?';
      params.push(gender);
    }

    // Get total count
    const [countResult] = await pool.execute(
      `SELECT COUNT(*) as total FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       ${whereClause}`,
      params
    );
    const total = countResult[0].total;

    // Get staff with user and center information
    const [staff] = await pool.execute(
      `SELECT 
        s.id,
        s.user_id,
        s.gender,
        s.phone,
        s.address,
        s.description,
        s.center_id,
        s.created_at,
        s.updated_at,
        u.name as user_name,
        u.status as user_status,
        c.name as center_name,
        c.field as center_field,
        COUNT(pm.id) as project_count
       FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       LEFT JOIN centers c ON s.center_id = c.id
       LEFT JOIN project_members pm ON s.id = pm.staff_id
       ${whereClause}
       GROUP BY s.id
       ORDER BY s.${sortBy} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    // Get unique centers for filter options
    const [centers] = await pool.execute(
      'SELECT id, name, field FROM centers ORDER BY name'
    );

    // Get unique genders for filter options
    const [genders] = await pool.execute(
      'SELECT DISTINCT gender FROM staff ORDER BY gender'
    );

    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.json({
      status: 'success',
      data: {
        staff,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: total,
          itemsPerPage: parseInt(limit),
          hasNextPage,
          hasPrevPage
        },
        filters: {
          availableCenters: centers,
          availableGenders: genders.map(g => g.gender)
        }
      }
    });

  } catch (error) {
    console.error('Get staff error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/staff/:id
// @desc    Get staff by ID with detailed information
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get staff details
    const [staff] = await pool.execute(
      `SELECT s.*, u.name as user_name, u.status as user_status,
              c.name as center_name, c.field as center_field
       FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       LEFT JOIN centers c ON s.center_id = c.id
       WHERE s.id = ?`,
      [id]
    );

    if (staff.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff not found'
      });
    }

    const staffMember = staff[0];

    // Get project memberships
    const [projects] = await pool.execute(
      `SELECT 
        pm.id,
        pm.start_time,
        pm.end_time,
        pm.created_at,
        p.id as project_id,
        p.name as project_name,
        p.description as project_description,
        p.project_status
       FROM project_members pm
       LEFT JOIN projects p ON pm.project_id = p.id
       WHERE pm.staff_id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        staff: staffMember,
        projects,
        stats: {
          projectCount: projects.length,
          activeProjects: projects.filter(p => !p.end_time).length
        }
      }
    });

  } catch (error) {
    console.error('Get staff by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   POST /api/staff
// @desc    Create a new staff member
// @access  Private (Admin/Manager only)
router.post('/', [authenticateToken, requireAdminOrManager, ...staffValidation], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { user_id, gender, phone, address, description, center_id } = req.body;

    // Check if user exists (if user_id is provided)
    if (user_id) {
      const [users] = await pool.execute(
        'SELECT id FROM users WHERE id = ?',
        [user_id]
      );

      if (users.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'User not found'
        });
      }

      // Check if user already has staff record
      const [existingStaff] = await pool.execute(
        'SELECT id FROM staff WHERE user_id = ?',
        [user_id]
      );

      if (existingStaff.length > 0) {
        return res.status(400).json({
          status: 'error',
          message: 'User already has a staff record'
        });
      }
    }

    // Check if center exists (if center_id is provided)
    if (center_id) {
      const [centers] = await pool.execute(
        'SELECT id FROM centers WHERE id = ?',
        [center_id]
      );

      if (centers.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Center not found'
        });
      }
    }

    // Check if phone number already exists
    const [existingPhone] = await pool.execute(
      'SELECT id FROM staff WHERE phone = ?',
      [phone]
    );

    if (existingPhone.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Phone number already exists'
      });
    }

    // Insert new staff member
    const [result] = await pool.execute(
      'INSERT INTO staff (user_id, gender, phone, address, description, center_id) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id || null, gender, phone, address, description || null, center_id || null]
    );

    const staffId = result.insertId;

    // Get the created staff member
    const [staff] = await pool.execute(
      `SELECT s.*, u.name as user_name, u.status as user_status,
              c.name as center_name, c.field as center_field
       FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       LEFT JOIN centers c ON s.center_id = c.id
       WHERE s.id = ?`,
      [staffId]
    );

    res.status(201).json({
      status: 'success',
      message: 'Staff member created successfully',
      data: staff[0]
    });

  } catch (error) {
    console.error('Create staff error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   PUT /api/staff/:id
// @desc    Update staff member by ID
// @access  Private (Admin/Manager only)
router.put('/:id', [authenticateToken, requireAdminOrManager, ...staffValidation], async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        status: 'error',
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { id } = req.params;
    const { user_id, gender, phone, address, description, center_id } = req.body;

    // Check if staff exists
    const [existingStaff] = await pool.execute(
      'SELECT id FROM staff WHERE id = ?',
      [id]
    );

    if (existingStaff.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff member not found'
      });
    }

    // Check if user exists (if user_id is provided)
    if (user_id) {
      const [users] = await pool.execute(
        'SELECT id FROM users WHERE id = ?',
        [user_id]
      );

      if (users.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'User not found'
        });
      }

      // Check if user already has staff record (excluding current staff member)
      const [existingUserStaff] = await pool.execute(
        'SELECT id FROM staff WHERE user_id = ? AND id != ?',
        [user_id, id]
      );

      if (existingUserStaff.length > 0) {
        return res.status(400).json({
          status: 'error',
          message: 'User already has a staff record'
        });
      }
    }

    // Check if center exists (if center_id is provided)
    if (center_id) {
      const [centers] = await pool.execute(
        'SELECT id FROM centers WHERE id = ?',
        [center_id]
      );

      if (centers.length === 0) {
        return res.status(400).json({
          status: 'error',
          message: 'Center not found'
        });
      }
    }

    // Check if phone number conflicts with existing staff
    const [phoneConflict] = await pool.execute(
      'SELECT id FROM staff WHERE phone = ? AND id != ?',
      [phone, id]
    );

    if (phoneConflict.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Phone number already exists'
      });
    }

    // Update staff member
    await pool.execute(
      'UPDATE staff SET user_id = ?, gender = ?, phone = ?, address = ?, description = ?, center_id = ? WHERE id = ?',
      [user_id || null, gender, phone, address, description || null, center_id || null, id]
    );

    // Get the updated staff member
    const [staff] = await pool.execute(
      `SELECT s.*, u.name as user_name, u.status as user_status,
              c.name as center_name, c.field as center_field
       FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       LEFT JOIN centers c ON s.center_id = c.id
       WHERE s.id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      message: 'Staff member updated successfully',
      data: staff[0]
    });

  } catch (error) {
    console.error('Update staff error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   DELETE /api/staff/:id
// @desc    Delete staff member by ID
// @access  Private (Admin only)
router.delete('/:id', [authenticateToken, requireAdminOrManager], async (req, res) => {
  try {
    const { id } = req.params;

    // Check if staff exists
    const [existingStaff] = await pool.execute(
      'SELECT id FROM staff WHERE id = ?',
      [id]
    );

    if (existingStaff.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff member not found'
      });
    }

    // Check if staff has associated project memberships
    const [memberCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM project_members WHERE staff_id = ?',
      [id]
    );

    if (memberCount[0].count > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot delete staff member with associated project memberships'
      });
    }

    // Delete staff member
    await pool.execute('DELETE FROM staff WHERE id = ?', [id]);

    res.json({
      status: 'success',
      message: 'Staff member deleted successfully'
    });

  } catch (error) {
    console.error('Delete staff error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/staff/:id/stats
// @desc    Get staff statistics
// @access  Private
router.get('/:id/stats', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if staff exists
    const [staff] = await pool.execute(
      'SELECT id FROM staff WHERE id = ?',
      [id]
    );

    if (staff.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Staff member not found'
      });
    }

    // Get project membership statistics
    const [projectStats] = await pool.execute(
      `SELECT 
        COUNT(*) as total_projects,
        SUM(CASE WHEN end_time IS NULL THEN 1 ELSE 0 END) as active_projects,
        SUM(CASE WHEN end_time IS NOT NULL THEN 1 ELSE 0 END) as completed_projects
       FROM project_members
       WHERE staff_id = ?`,
      [id]
    );

    // Get project status distribution
    const [statusStats] = await pool.execute(
      `SELECT 
        p.project_status,
        COUNT(*) as count
       FROM project_members pm
       LEFT JOIN projects p ON pm.project_id = p.id
       WHERE pm.staff_id = ?
       GROUP BY p.project_status`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        staffId: parseInt(id),
        projects: projectStats[0],
        statusDistribution: statusStats
      }
    });

  } catch (error) {
    console.error('Get staff stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

module.exports = router; 