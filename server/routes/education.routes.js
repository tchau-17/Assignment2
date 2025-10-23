import express from 'express';
import educationCtrl from '../controllers/education.controller.js';

const router = express.Router();

router.route('/api/educations')
  .post(educationCtrl.create)
  .get(educationCtrl.list)
  .delete(educationCtrl.removeAll); 

router.route('/api/educations/:educationId')
  .get(educationCtrl.read)
  .put(educationCtrl.update)
  .delete(educationCtrl.remove);

router.param('educationId', educationCtrl.educationByID);

export default router;