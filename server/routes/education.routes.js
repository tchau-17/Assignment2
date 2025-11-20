import express from 'express';
import educationCtrl from '../controllers/education.controller.js';

const router = express.Router();

router.route('/')
  .post(educationCtrl.create)
  .get(educationCtrl.list)
  .delete(educationCtrl.removeAll); 

router.route('/:educationId')
  .get(educationCtrl.read)
  .put(educationCtrl.update)
  .delete(educationCtrl.remove);

router.param('educationId', educationCtrl.educationByID);

export default router;