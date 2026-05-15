const express = require('express');
const healthRoute = require('./healthRoute.js');
const itemRoute = require('./itemRoute.js');
const authRoute = require('./authRoute.js');

const router = express.Router();

router.use('/', healthRoute);
router.use('/items', itemRoute);
router.use('/auth', authRoute);

module.exports = router;
