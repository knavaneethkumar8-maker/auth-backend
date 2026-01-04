const express = require('express');
const router = express.Router();
const logoutController = require('../../controllers/logoutController');


router.route('/')
  .post(logoutController.logoutHandler);



module.exports = router;