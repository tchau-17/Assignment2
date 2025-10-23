import Project from '../models/project.model.js';
import extend from 'lodash/extend.js';
import errorHandler from '../helpers/dbErrorHandler.js';

/**
 * Middleware: Tải Project bằng ID
 */
const projectByID = async (req, res, next, id) => {
  try {
    let project = await Project.findById(id);
    if (!project) {
      return res.status('404').json({
        error: "Project not found"
      });
    }
    req.project = project;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve project"
    });
  }
};

/**
 * POST /api/projects - Tạo Project mới
 */
const create = async (req, res) => {
  const project = new Project(req.body);
  try {
    await project.save();
    return res.status(201).json({
      message: "Project created successfully!",
      project: project
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * GET /api/projects - Lấy danh sách tất cả Projects
 */
const list = async (req, res) => {
  try {
    let projects = await Project.find().select('title firstname lastname email completion created');
    res.json(projects);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * GET /api/projects/:projectId - Đọc chi tiết một Project
 */
const read = (req, res) => {
  return res.json(req.project);
};

/**
 * PUT /api/projects/:projectId - Cập nhật một Project
 */
const update = async (req, res) => {
  try {
    let project = req.project; 
    project = extend(project, req.body); 
    project.updated = Date.now();
    
    await project.save();
    
    res.status(200).json({
      message: "Project updated successfully!",
      project: project
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * DELETE /api/projects/:projectId - Xóa một Project
 */
const remove = async (req, res) => {
  try {
    let project = req.project;
    await project.deleteOne(); 
    return res.status(200).json({
      message: "Project successfully deleted!",
      deletedProject: project
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * DELETE /api/projects - Xóa TẤT CẢ Projects (Nếu route được định nghĩa)
 */
const removeAll = async (req, res) => {
	try {
		const result = await Project.deleteMany({});
		return res.status(200).json({
			message: `Successfully deleted ${result.deletedCount} projects.`,
		});
	} catch (err) {
		return res.status(400).json({
			error: errorHandler.getErrorMessage(err),
		});
	}
};

export default { create, projectByID, read, list, remove, removeAll, update };