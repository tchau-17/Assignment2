import Education from '../models/education.model.js';
import extend from 'lodash/extend.js';
import errorHandler from '../helpers/dbErrorHandler.js';

/**
 * Middleware: Tải Education bằng ID
 */
const educationByID = async (req, res, next, id) => {
  try {
    let education = await Education.findById(id);
    if (!education) {
      return res.status('404').json({
        error: "Education record not found"
      });
    }
    req.education = education;
    next();
  } catch (err) {
    return res.status(400).json({
      error: "Could not retrieve education record"
    });
  }
};

/**
 * POST /api/educations - Tạo Education mới
 */
const create = async (req, res) => {
  const education = new Education(req.body);
  try {
    await education.save();
    return res.status(201).json({
      message: "Education record created successfully!",
      education: education
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * GET /api/educations - Lấy danh sách tất cả Education Records
 */
const list = async (req, res) => {
  try {
    let educations = await Education.find().select('title firstname lastname email completion created');
    res.json(educations);
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * GET /api/educations/:educationId - Đọc chi tiết một Education Record
 */
const read = (req, res) => {
  return res.json(req.education);
};

/**
 * PUT /api/educations/:educationId - Cập nhật một Education Record
 */
const update = async (req, res) => {
  try {
    let education = req.education; 
    education = extend(education, req.body); 
    education.updated = Date.now();
    
    await education.save();
    
    res.status(200).json({
      message: "Education record updated successfully!",
      education: education
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * DELETE /api/educations/:educationId - Xóa một Education Record
 */
const remove = async (req, res) => {
  try {
    let education = req.education;
    await education.deleteOne(); 
    return res.status(200).json({
      message: "Education record successfully deleted!",
      deletedEducation: education
    });
  } catch (err) {
    return res.status(400).json({
      error: errorHandler.getErrorMessage(err)
    });
  }
};

/**
 * DELETE /api/educations - Xóa TẤT CẢ Education Records (Nếu route được định nghĩa)
 */
const removeAll = async (req, res) => {
	try {
		const result = await Education.deleteMany({});
		return res.status(200).json({
			message: `Successfully deleted ${result.deletedCount} education records.`,
		});
	} catch (err) {
		return res.status(400).json({
			error: errorHandler.getErrorMessage(err),
		});
	}
};

export default { create, educationByID, read, list, remove, removeAll, update };