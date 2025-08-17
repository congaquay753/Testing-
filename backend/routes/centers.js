const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, requireAdminOrManager } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const centerValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Center name must be between 2 and 255 characters'),
  body('field')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Field must be between 2 and 255 characters'),
  body('address')
    .trim()
    .isLength({ min: 5, max: 1000 })
    .withMessage('Address must be between 5 and 1000 characters')
];

// @route   GET /api/centers
// @desc    Get all centers with optional filtering and pagination
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      field = '',
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const validSortFields = ['id', 'name', 'field', 'address', 'created_at', 'updated_at'];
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
      whereClause += ' AND (c.name LIKE ? OR c.field LIKE ? OR c.address LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (field) {
      whereClause += ' AND c.field = ?';
      params.push(field);
    }

    // Get total count
    const [countResult] = await pool.execute(
      `SELECT COUNT(*) as total FROM centers c ${whereClause}`,
      params
    );
    const total = countResult[0].total;

    // Get centers with staff and project counts
    const [centers] = await pool.execute(
      `SELECT 
        c.id,
        c.name,
        c.field,
        c.address,
        c.created_at,
        c.updated_at,
        COUNT(DISTINCT s.id) as staff_count,
        COUNT(DISTINCT p.id) as project_count
       FROM centers c
       LEFT JOIN staff s ON c.id = s.center_id
       LEFT JOIN projects p ON c.id = p.center_id
       ${whereClause}
       GROUP BY c.id
       ORDER BY c.${sortBy} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    // Get unique fields for filter options
    const [fields] = await pool.execute(
      'SELECT DISTINCT field FROM centers ORDER BY field'
    );

    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.json({
      status: 'success',
      data: {
        centers,
        pagination: {
          currentPage: parseInt(page),
          totalPages,
          totalItems: total,
          itemsPerPage: parseInt(limit),
          hasNextPage,
          hasPrevPage
        },
        filters: {
          availableFields: fields.map(f => f.field)
        }
      }
    });

  } catch (error) {
    console.error('Get centers error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/centers/:id
// @desc    Get center by ID with detailed information
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get center details
    const [centers] = await pool.execute(
      'SELECT * FROM centers WHERE id = ?',
      [id]
    );

    if (centers.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Center not found'
      });
    }

    const center = centers[0];

    // Get staff members
    const [staff] = await pool.execute(
      `SELECT s.id, s.gender, s.phone, s.address, s.description,
              u.name as user_name, u.status as user_status
       FROM staff s
       LEFT JOIN users u ON s.user_id = u.id
       WHERE s.center_id = ?`,
      [id]
    );

    // Get projects
    const [projects] = await pool.execute(
      `SELECT id, name, description, project_status, created_at, updated_at
       FROM projects
       WHERE center_id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        center,
        staff,
        projects,
        stats: {
          staffCount: staff.length,
          projectCount: projects.length
        }
      }
    });

  } catch (error) {
    console.error('Get center by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   POST /api/centers
// @desc    Create a new center
// @access  Private (Admin/Manager only)
router.post('/', [authenticateToken, requireAdminOrManager, ...centerValidation], async (req, res) => {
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

    const { name, field, address } = req.body;

    // Check if center name already exists
    const [existingCenters] = await pool.execute(
      'SELECT id FROM centers WHERE name = ?',
      [name]
    );

    if (existingCenters.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Center name already exists'
      });
    }

    // Insert new center
    const [result] = await pool.execute(
      'INSERT INTO centers (name, field, address) VALUES (?, ?, ?)',
      [name, field, address]
    );

    const centerId = result.insertId;

    // Get the created center
    const [centers] = await pool.execute(
      'SELECT * FROM centers WHERE id = ?',
      [centerId]
    );

    res.status(201).json({
      status: 'success',
      message: 'Center created successfully',
      data: centers[0]
    });

  } catch (error) {
    console.error('Create center error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   PUT /api/centers/:id
// @desc    Update center by ID
// @access  Private (Admin/Manager only)
router.put('/:id', [authenticateToken, requireAdminOrManager, ...centerValidation], async (req, res) => {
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
    const { name, field, address } = req.body;

    // Check if center exists
    const [existingCenters] = await pool.execute(
      'SELECT id FROM centers WHERE id = ?',
      [id]
    );

    if (existingCenters.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Center not found'
      });
    }

    // Check if new name conflicts with existing centers
    const [nameConflict] = await pool.execute(
      'SELECT id FROM centers WHERE name = ? AND id != ?',
      [name, id]
    );

    if (nameConflict.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Center name already exists'
      });
    }

    // Update center
    await pool.execute(
      'UPDATE centers SET name = ?, field = ?, address = ? WHERE id = ?',
      [name, field, address, id]
    );

    // Get the updated center
    const [centers] = await pool.execute(
      'SELECT * FROM centers WHERE id = ?',
      [id]
    );

    res.json({
      status: 'success',
      message: 'Center updated successfully',
      data: centers[0]
    });

  } catch (error) {
    console.error('Update center error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   DELETE /api/centers/:id
// @desc    Delete center by ID
// @access  Private (Admin only)
router.delete('/:id', [authenticateToken, requireAdminOrManager], async (req, res) => {
  try {
    const { id } = req.params;

    // Check if center exists
    const [existingCenters] = await pool.execute(
      'SELECT id FROM centers WHERE id = ?',
      [id]
    );

    if (existingCenters.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Center not found'
      });
    }

    // Check if center has associated staff or projects
    const [staffCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM staff WHERE center_id = ?',
      [id]
    );

    const [projectCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM projects WHERE center_id = ?',
      [id]
    );

    if (staffCount[0].count > 0 || projectCount[0].count > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot delete center with associated staff or projects'
      });
    }

    // Delete center
    await pool.execute('DELETE FROM centers WHERE id = ?', [id]);

    res.json({
      status: 'success',
      message: 'Center deleted successfully'
    });

  } catch (error) {
    console.error('Delete center error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/centers/:id/stats
// @desc    Get center statistics
// @access  Private
router.get('/:id/stats', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if center exists
    const [centers] = await pool.execute(
      'SELECT id FROM centers WHERE id = ?',
      [id]
    );

    if (centers.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Center not found'
      });
    }

    // Get staff statistics
    const [staffStats] = await pool.execute(
      `SELECT 
        COUNT(*) as total_staff,
        SUM(CASE WHEN gender = 'male' THEN 1 ELSE 0 END) as male_count,
        SUM(CASE WHEN gender = 'female' THEN 1 ELSE 0 END) as female_count,
        SUM(CASE WHEN gender = 'other' THEN 1 ELSE 0 END) as other_count
       FROM staff
       WHERE center_id = ?`,
      [id]
    );

    // Get project statistics
    const [projectStats] = await pool.execute(
      `SELECT 
        COUNT(*) as total_projects,
        SUM(CASE WHEN project_status = 'planning' THEN 1 ELSE 0 END) as planning_count,
        SUM(CASE WHEN project_status = 'in_progress' THEN 1 ELSE 0 END) as in_progress_count,
        SUM(CASE WHEN project_status = 'completed' THEN 1 ELSE 0 END) as completed_count,
        SUM(CASE WHEN project_status = 'on_hold' THEN 1 ELSE 0 END) as on_hold_count,
        SUM(CASE WHEN project_status = 'cancelled' THEN 1 ELSE 0 END) as cancelled_count
       FROM projects
       WHERE center_id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        centerId: parseInt(id),
        staff: staffStats[0],
        projects: projectStats[0]
      }
    });

  } catch (error) {
    console.error('Get center stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

module.exports = router; 