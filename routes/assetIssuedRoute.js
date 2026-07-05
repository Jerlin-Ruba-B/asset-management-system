const express = require('express')
const router = express.Router()
const assetIssuedController = require('../controllers/assetIssuedController')



router.post('/create',assetIssuedController.createAssetIssued)
router.post('/list',assetIssuedController.listAssetIssued)
router.post('/return',assetIssuedController.createAssetIssued)
router.post('/scrap',assetIssuedController.createAssetIssued)

module.exports = router