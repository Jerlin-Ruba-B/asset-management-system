const express = require('express');
const router = express.Router();
const {createAssetCategory,listAssetCategories,updateAssetCategory} = require('../controllers/assetCategoryController');

router.post('/create',createAssetCategory);
router.post('/list',listAssetCategories);
router.put('/update',updateAssetCategory);

module.exports = router;