const express = require('express');
const router = express.Router();
const reviewController = require('../../controllers/reviewController');
const ROLES_LIST = require('../../config/rolesList');
const verifyRoles = require('../../middleware/verifyRoles');


router.route('/')
  .get(reviewController.getAllReviews)
  .post(reviewController.addNewReview)
  .delete( verifyRoles(ROLES_LIST.Admin),reviewController.deleteReview);

router.route('/:id')
  .get(reviewController.getReview);

router.route('/update')
  .post(reviewController.updateReview);



module.exports = router;
  

