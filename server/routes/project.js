const express = require('express');
const router = express.Router();
const { upload: multerUpload, createProject, deleteProject, fetchProjects } = require('../controllers/projectController');
const auth = require('../middlewares/auth');

/**
 * @swagger
 * /api/v1/projects:
 *   post:
 *     summary: Create a new project
 *     tags: [Project]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - category
 *               - files
 *             properties:
 *               name:
 *                 type: string
 *               category:
 *                 type: string
 *                 enum: [video-editing, cgi, motion-graphics]
 *               files:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *     responses:
 *       201:
 *         description: Project created successfully
 *       400:
 *         description: Validation error or missing files
 *       500:
 *         description: Server error
 */
router.post('/projects', auth, multerUpload.fields([
    { name: 'thumbnail', maxCount: 1 },
    { name: 'gallery', maxCount: 8 }
]), createProject);

/**
 * @swagger
 * /api/v1/projects/{project_Id}:
 *   delete:
 *     summary: Delete a project by project_Id
 *     tags: [Project]
 *     parameters:
 *       - in: path
 *         name: project_Id
 *         required: true
 *         schema:
 *           type: string
 *         description: The UUID of the project
 *     responses:
 *       200:
 *         description: Project deleted successfully
 *       404:
 *         description: Project not found
 *       500:
 *         description: Server error
 */
router.delete('/projects/:project_Id', auth, deleteProject);

/**
 * @swagger
 * /api/v1/projects:
 *   get:
 *     summary: Fetch projects with filters and pagination
 *     tags: [Project]
 *     parameters:
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *           enum: [video-editing, cgi, motion-graphics]
 *         description: Filter by category
 *       - in: query
 *         name: is_enabled
 *         schema:
 *           type: boolean
 *         description: Filter by enabled status
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *         description: Page number for pagination
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *         description: Number of items per page
 *     responses:
 *       200:
 *         description: List of projects
 *       500:
 *         description: Server error
 */
router.get('/projects', fetchProjects);

module.exports = router;
