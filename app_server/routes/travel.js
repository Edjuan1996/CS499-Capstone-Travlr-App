var express = require('express');
var router = express.Router();
const ctrlTravel = require('../controllers/travel');

/* GET travel page. */
router.get('/', ctrlTravel.travel);

/* GET individual trip detail page. */
router.get('/:tripCode', ctrlTravel.tripDetail);

module.exports = router;