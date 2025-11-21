const express = require('express');
const router = express.Router();
const requireUser = require('../middlewares/requireUser.middleware');
const controller = require('../controllers/session.controller');

router.post('/', requireUser, controller.create);
router.get('/', requireUser, controller.list);

module.exports = router;