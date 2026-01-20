const express = require('express');
const router = express.Router()
const {getcontroller} = require('../controller/getcontroller')


router.get('/getdata',getcontroller)

module.exports = router;