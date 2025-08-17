const express = require('express');
const { body, validationResult } = require('express-validator');
const { pool } = require('../config/database');
const { authenticateToken, requireAdminOrManager } = require('../middleware/auth');

const router = express.Router();

// Validation rules
const projectValidation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 255 })
    .withMessage('Project name must be between 2 and 255 characters'),
  body('description')
    .optional()
    .trim()
    .isLength({ max: 2000 })
    .withMessage('Description must not exceed 2000 characters'),
  body('center_id')
    .isInt({ min: 1 })
    .withMessage('Center ID must be a positive integer'),
  body('project_status')
    .isIn(['planning', 'in_progress', 'completed', 'on_hold', 'cancelled'])
    .withMessage('Invalid project status')
];

// @route   GET /api/projects
// @desc    Get all projects with optional filtering and pagination
// @access  Private
router.get('/', authenticateToken, async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search = '', 
      center_id = '',
      project_status = '',
      sortBy = 'created_at',
      sortOrder = 'DESC'
    } = req.query;

    const offset = (page - 1) * limit;
    const validSortFields = ['id', 'name', 'center_id', 'project_status', 'created_at', 'updated_at'];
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
      whereClause += ' AND (p.name LIKE ? OR p.description LIKE ?)';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
    }

    if (center_id) {
      whereClause += ' AND p.center_id = ?';
      params.push(parseInt(center_id));
    }

    if (project_status) {
      whereClause += ' AND p.project_status = ?';
      params.push(project_status);
    }

    // Get total count
    const [countResult] = await pool.execute(
      `SELECT COUNT(*) as total FROM projects p ${whereClause}`,
      params
    );
    const total = countResult[0].total;

    // Get projects with center information
    const [projects] = await pool.execute(
      `SELECT 
        p.id,
        p.name,
        p.description,
        p.center_id,
        p.project_status,
        p.created_at,
        p.updated_at,
        c.name as center_name,
        c.field as center_field,
        COUNT(pm.id) as member_count
       FROM projects p
       LEFT JOIN centers c ON p.center_id = c.id
       LEFT JOIN project_members pm ON p.id = pm.project_id
       ${whereClause}
       GROUP BY p.id
       ORDER BY p.${sortBy} ${sortOrder}
       LIMIT ? OFFSET ?`,
      [...params, parseInt(limit), offset]
    );

    // Get unique centers for filter options
    const [centers] = await pool.execute(
      'SELECT id, name, field FROM centers ORDER BY name'
    );

    // Get unique project statuses for filter options
    const [statuses] = await pool.execute(
      'SELECT DISTINCT project_status FROM projects ORDER BY project_status'
    );

    const totalPages = Math.ceil(total / limit);
    const hasNextPage = page < totalPages;
    const hasPrevPage = page > 1;

    res.json({
      status: 'success',
      data: {
        projects,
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
          availableStatuses: statuses.map(s => s.project_status)
        }
      }
    });

  } catch (error) {
    console.error('Get projects error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/projects/:id
// @desc    Get project by ID with detailed information
// @access  Private
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Get project details
    const [projects] = await pool.execute(
      `SELECT p.*, c.name as center_name, c.field as center_field
       FROM projects p
       LEFT JOIN centers c ON p.center_id = c.id
       WHERE p.id = ?`,
      [id]
    );

    if (projects.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    const project = projects[0];

    // Get project members
    const [members] = await pool.execute(
      `SELECT 
        pm.id,
        pm.start_time,
        pm.end_time,
        pm.created_at,
        s.id as staff_id,
        s.gender,
        s.phone,
        s.address,
        s.description,
        u.name as user_name,
        u.status as user_status
       FROM project_members pm
       LEFT JOIN staff s ON pm.staff_id = s.id
       LEFT JOIN users u ON s.user_id = u.id
       WHERE pm.project_id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        project,
        members,
        stats: {
          memberCount: members.length,
          activeMembers: members.filter(m => !m.end_time).length
        }
      }
    });

  } catch (error) {
    console.error('Get project by ID error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   POST /api/projects
// @desc    Create a new project
// @access  Private (Admin/Manager only)
router.post('/', [authenticateToken, requireAdminOrManager, ...projectValidation], async (req, res) => {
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

    const { name, description, center_id, project_status } = req.body;

    // Check if center exists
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

    // Check if project name already exists in the same center
    const [existingProjects] = await pool.execute(
      'SELECT id FROM projects WHERE name = ? AND center_id = ?',
      [name, center_id]
    );

    if (existingProjects.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Project name already exists in this center'
      });
    }

    // Insert new project
    const [result] = await pool.execute(
      'INSERT INTO projects (name, description, center_id, project_status) VALUES (?, ?, ?, ?)',
      [name, description, center_id, project_status]
    );

    const projectId = result.insertId;

    // Get the created project
    const [projects] = await pool.execute(
      `SELECT p.*, c.name as center_name, c.field as center_field
       FROM projects p
       LEFT JOIN centers c ON p.center_id = c.id
       WHERE p.id = ?`,
      [projectId]
    );

    res.status(201).json({
      status: 'success',
      message: 'Project created successfully',
      data: projects[0]
    });

  } catch (error) {
    console.error('Create project error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   PUT /api/projects/:id
// @desc    Update project by ID
// @access  Private (Admin/Manager only)
router.put('/:id', [authenticateToken, requireAdminOrManager, ...projectValidation], async (req, res) => {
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
    const { name, description, center_id, project_status } = req.body;

    // Check if project exists
    const [existingProjects] = await pool.execute(
      'SELECT id FROM projects WHERE id = ?',
      [id]
    );

    if (existingProjects.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    // Check if center exists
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

    // Check if new name conflicts with existing projects in the same center
    const [nameConflict] = await pool.execute(
      'SELECT id FROM projects WHERE name = ? AND center_id = ? AND id != ?',
      [name, center_id, id]
    );

    if (nameConflict.length > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Project name already exists in this center'
      });
    }

    // Update project
    await pool.execute(
      'UPDATE projects SET name = ?, description = ?, center_id = ?, project_status = ? WHERE id = ?',
      [name, description, center_id, project_status, id]
    );

    // Get the updated project
    const [projects] = await pool.execute(
      `SELECT p.*, c.name as center_name, c.field as center_field
       FROM projects p
       LEFT JOIN centers c ON p.center_id = c.id
       WHERE p.id = ?`,
      [id]
    );

    res.json({
      status: 'success',
      message: 'Project updated successfully',
      data: projects[0]
    });

  } catch (error) {
    console.error('Update project error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   DELETE /api/projects/:id
// @desc    Delete project by ID
// @access  Private (Admin only)
router.delete('/:id', [authenticateToken, requireAdminOrManager], async (req, res) => {
  try {
    const { id } = req.params;

    // Check if project exists
    const [existingProjects] = await pool.execute(
      'SELECT id FROM projects WHERE id = ?',
      [id]
    );

    if (existingProjects.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    // Check if project has associated members
    const [memberCount] = await pool.execute(
      'SELECT COUNT(*) as count FROM project_members WHERE project_id = ?',
      [id]
    );

    if (memberCount[0].count > 0) {
      return res.status(400).json({
        status: 'error',
        message: 'Cannot delete project with associated members'
      });
    }

    // Delete project
    await pool.execute('DELETE FROM projects WHERE id = ?', [id]);

    res.json({
      status: 'success',
      message: 'Project deleted successfully'
    });

  } catch (error) {
    console.error('Delete project error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

// @route   GET /api/projects/:id/stats
// @desc    Get project statistics
// @access  Private
router.get('/:id/stats', authenticateToken, async (req, res) => {
  try {
    const { id } = req.params;

    // Check if project exists
    const [projects] = await pool.execute(
      'SELECT id FROM projects WHERE id = ?',
      [id]
    );

    if (projects.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Project not found'
      });
    }

    // Get member statistics
    const [memberStats] = await pool.execute(
      `SELECT 
        COUNT(*) as total_members,
        SUM(CASE WHEN end_time IS NULL THEN 1 ELSE 0 END) as active_members,
        SUM(CASE WHEN end_time IS NOT NULL THEN 1 ELSE 0 END) as completed_members
       FROM project_members
       WHERE project_id = ?`,
      [id]
    );

    // Get staff gender distribution
    const [genderStats] = await pool.execute(
      `SELECT 
        s.gender,
        COUNT(*) as count
       FROM project_members pm
       LEFT JOIN staff s ON pm.staff_id = s.id
       WHERE pm.project_id = ?
       GROUP BY s.gender`,
      [id]
    );

    res.json({
      status: 'success',
      data: {
        projectId: parseInt(id),
        members: memberStats[0],
        genderDistribution: genderStats
      }
    });

  } catch (error) {
    console.error('Get project stats error:', error);
    res.status(500).json({
      status: 'error',
      message: 'Internal server error'
    });
  }
});

module.exports = router; 