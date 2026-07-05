const db = require('../models');
const Asset = db.Asset;
const AssetCategory = db.AssetCategory;
const {fn,col} = require('sequelize');

const createAsset = async(req,res) => {
    try{
        const {assetCode,serialNumber,assetCategoryId,make,model,purchaseDate,purchaseValue,branch,status} = req.body;
        if(!assetCode || !serialNumber || !assetCategoryId || !make || !model || !purchaseDate || !purchaseValue || !branch){
            return res.status(400).json({message: 'All Input Fields are required'});
        }
        const alreadyExists = await Asset.findOne({where:{[db.Sequelize.Op.or]:[{assetCode:assetCode},{serialNumber:serialNumber}]}});
        if(alreadyExists){
            return res.status(400).json({message: 'Asset with the same assetCode or serialNumber already exists'});
        }
        console.log("here...15")
        const assetCategory = await AssetCategory.findByPk(assetCategoryId);
        if(!assetCategory){
            return res.status(400).json({message: 'Invalid assetCategoryId'});
        }
        const newAsset = await Asset.create({
            assetCode,
            serialNumber,
            assetCategoryId,
            make,
            model,
            purchaseDate,
            purchaseValue,
            branch,
            status
        });
        return res.status(201).json({message: 'Asset created successfully', data: newAsset});
    }   
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

const listAssets = async(req,res) => {
    try{
        const {assetCategoryId,make,status,model,page} = req.body;
        let limit = 5;
        let offset = ((page || 1)-1)*limit;
        if(!assetCategoryId && !make && !status && !model){
            const assetList = await Asset.findAll({attributes:{exclude:["assetCategoryId"]},include:[{model:AssetCategory,as:'assetCategory',attributes:['categoryName']}],order:[['createdAt','DESC']],limit,offset});
            return res.status(200).json({message: 'Fetched successfully', assetList});
        }
        let cond = {};
        if(assetCategoryId){
            cond.assetCategoryId = assetCategoryId;
        }
        if(make){
            cond.make = make;
        }
        if(status){
            cond.status = status;
        }
        if(model){
            cond.model = model;
        }   

        const assetList = await Asset.findAll({where:cond,attributes:{exclude:["assetCtegoryId"]},include:[{model:AssetCategory,as:'assetCategory',attributes:['categoryName']}],order:[['createdAt','DESC']],limit,offset});
        return res.status(200).json({message: 'Fetched successfully', assetList});

    }
    catch(error){
        console.log(error,"error")
        return res.status(500).json({message: 'Internal server error'});
    }
}

const updateAsset = async(req,res) => {
    try{
        const {assetCategoryId,make,model,purchaseDate,purchaseValue,branch,status,id,serialNumber,assetCode} = req.body;
        if(!assetCategoryId || !make || !model || !purchaseDate || !purchaseValue || !branch || !status || !serialNumber || !assetCode){
            return res.status(400).json({message: 'All fields are required to update'});
        }
        const asset = await Asset.findOne({where:{id,assetCode,serialNumber}});
        if(!asset){
            return res.status(404).json({message: 'Asset not found'});
        }
        if(asset.status == 'Under Maintenance' && status == 'In Stock'){
            status = 'In Stock';
        }else{
            status = asset.status;
        }
        
        await asset.update({assetCategoryId,make,model,purchaseDate,purchaseValue,branch,status});
        return res.status(200).json({message: 'Asset updated successfully', data: asset});
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

const stockList = async(req,res) => {
    try{
        const totalCount = await Asset.count({where:{status:'In Stock'}});
        const totalValue = await Asset.sum('purchaseValue',{where:{status:'In Stock'}});
        const getInStockAssets = await Asset.findAll({
            attributes:[
                "branch",
                [fn('COUNT',col("id")),"assetCount"],
                [fn('SUM',col("purchaseValue")),"totalValue"]
            ],
            where:{status:'In Stock'},
            group:['branch']
        });
        return res.status(200).json({message: 'Fetched successfully', assetList: {getInStockAssets, totalCount, totalValue}});
    }
    catch(error){
        console.log(error,"error")
        return res.status(500).json({message: 'Internal server error'});
    }
}

module.exports = {
    createAsset,
    listAssets,
    updateAsset,
    stockList
}   