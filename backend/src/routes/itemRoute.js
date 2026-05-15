const express = require('express');
const itemController = require('../controllers/itemController.js');
const authMiddleware = require('../middlewares/authMiddleware.js');

const router = express.Router();

router.get('/', itemController.getItems);
router.get('/:id', itemController.getItem);
router.post('/', authMiddleware, itemController.createItem);

module.exports = router;
