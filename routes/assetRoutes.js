const express = require('express');
const router = express.Router();
const assetController = require('../controllers/assetController');

router.post('/create',assetController.createAsset);
router.post('/list',assetController.listAssets);
router.put('/update',assetController.updateAsset);   

router.get('/stock-list',assetController.stockList);

module.exports = router;