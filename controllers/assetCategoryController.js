const db = require('../models');
const AssetCategory = db.AssetCategory;

const createAssetCategory = async(req,res) => {
    try{
       const {categoryName} = req.body;
       console.log("yse here")
         if(!categoryName){
          return res.status(400).json({message: 'All Input Fields are required'});
         }
        const alreadyExists = await AssetCategory.findOne({where:{categoryName:categoryName}}); 
        if(alreadyExists){
            return res.status(400).json({message: 'Asset Category with this name already exists'});
        }
        const assetCategory = await AssetCategory.create({categoryName:categoryName});
        return res.status(201).json({message: 'Asset Category created successfully',assetCategory});
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

const listAssetCategories = async(req,res) => {
    try{
        const {status,page} = req.body;
        let limit = 5;
        let offset = ((page || 1)-1)*limit
        if(!status){
            const assetCategoryList = await AssetCategory.findAll({attributes:['id','categoryName','status'],order:[['createdAt','DESC']],limit,offset})
            return res.status(200).json({message: 'Fetched successfully',assetCategoryList});
        }
        let cond = {}
        if(status){
            cond.status = status
        }
        const assetCategoryList = await AssetCategory.findAll({where:cond,attributes:['id','categoryName','status'],order:[['createdAt','DESC']],limit,offset,where:cond})
        return res.status(200).json({message: 'Fetched successfully',assetCategoryList});
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

const updateAssetCategory = async(req,res) => {
    try{
        const {categoryName,status,id} = req.body;
        if(!categoryName || !status || !id){
            return res.status(400).json({message: 'All Input Fields are required'});
        }   
        const assetCategoryExists = await AssetCategory.findByPk(id);
        if(!assetCategoryExists){
            return res.status(404).json({message: 'Category not found'});
        }
        const alreadyCategoryNameExists = await AssetCategory.findOne({where:{categoryName,id:{[db.Sequelize.Op.ne]:id}}})
        if(alreadyCategoryNameExists){
            return res.status(400).json({message: 'Asset Category with this name already exists'});
        }   
        await assetCategoryExists.update({categoryName,status});
        return res.status(200).json({message: 'Asset Category updated successfully',assetCategoryExists});
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }
}

module.exports = {createAssetCategory,listAssetCategories,updateAssetCategory
}
