const { where } = require('sequelize');
const db = require('../models');
const AssetIssued = db.AssetIssued;
const Employee = db.Employee;
const Asset = db.Asset;

const createAssetIssued = async(req,res)=>{
    try{
        const {employeeId,assetId} = req.body;
        if(!employeeId || !assetId){
            return res.status(400).json({message: 'All Input Fields are required'});
        }
        //To check whether employee id is correct
        const isemployeeExists = await Employee.findByPk(employeeId);
        if(!isemployeeExists){
            return res.status(400).json({message: 'Employee with this id does not exist'});
        }
        //To check whether asset id is correct
        const isAssetExists = await Asset.findByPk(assetId);
        if(!isAssetExists){
            return res.status(400).json({message: 'Asset with this id does not exist'});
        }

        //If the asset status is In stock
        if(isAssetExists.status != 'In Stock'){
            return res.status(400).json({message:'This asset is not available to issue'})
        }

        const alreadyIssued = await AssetIssued.findOne({where:{assetId,status:'Issued'}});
        console.log(alreadyIssued,"already")

        if(alreadyIssued && alreadyIssued.employeeId == employeeId){
            return res.status(400).json({message: 'This asset is already issued to this employee'});
        }else if(alreadyIssued && alreadyIssued.employeeId != employeeId){
            return res.status(400).json({message:"This asset is already issued to another employee"})
        }
        const assetIssued = await AssetIssued.create({employeeId,assetId,issuedDate:new Date()});
        await Asset.update({status:'Issued'},{where:{id:assetId}})
        return res.status(201).json({message: 'Asset Issued successfully',assetIssued});    
    }
    catch(error){
        return res.status(500).json({message: 'Internal server error'});    
    }
}

const listAssetIssued = async(req,res)=>{
    try{
        const {page} = req.body;
        let limit = 5;
        let offset = ((page || 1)-1)*limit
        const assetIssuedList = await AssetIssued.findAll({attributes:{exclude:['assetId','employeeId']},include:[{model:Employee,as:'employee',attributes:['name']},{model:Asset,as:'asset',attributes:['model'] }],order:[['createdAt','DESC']],limit,offset});
        return res.status(200).json({message: 'Fetched successfully',assetIssuedList});
    }catch(error){
        console.log(error)
        return res.status(500).json({message: 'Internal server error'});    
    }
}

const returnAssetIssued = async(req,res)=>{
    try{
        const {id,status,returnReason} = req.body;
        console.log(req.body,"body..")
        if(!status && !id && !returnReason){
            return res.status(400).json({message: 'All Input Fields are required'});
        }
        const assetIssued = await AssetIssued.findByPk(id);
        if(!assetIssued){
            return res.status(400).json({message: 'Asset Issued with this id does not exist'});
        }
        if(assetIssued.status !== 'Issued'){
            return res.status(400).json({message: "This asset can't be returned"});
        }
        if(returnReason == 'Upgrade' || returnReason == 'Resignation'){
            await Asset.update({status:'In Stock'},{where:{id:assetIssued.assetId}});
        }
        if(returnReason == 'Repair'){
            await Asset.update({status:'Under Maintenance'},{where:{id:assetIssued.assetId}});
        }
        await assetIssued.update({status,returnReason,returnedDate:new Date()});
        return res.status(200).json({message: 'Asset Returned Successfully',assetIssued});
    }catch(error){
        return res.status(500).json({message: 'Internal server error'});
    }}

    const scrapAsset = async(req,res)=>{
        try{
            const {id,status} = req.body;
            if(!id || !status){
                return res.status(400).json({message: 'All Input Fields are required'});
            }
            const assetExist = await Asset.findByPk(id);
            if(assetExist.status == 'Scrapped'){
                return res.status(400).json({message: "This asset already scrapped"});
            }
            if(!assetExist){
                return res.status(400).json({message: 'Asset with this id does not exist'});
            }
            if(assetExist.status != 'Under Maintenance'){
                return res.status(400).json({message: "Asset can't scrapped because it is not under maintenance"});
            }
            await Asset.update({status:"Scrapped"},{where:{id:id}})
            return res.status(200).json({message:"Asset Scrapped Successfully"})

        }catch(error){
            return res.status(500).json({message: 'Internal server error'});
        }
    }



module.exports = {
    createAssetIssued,
    listAssetIssued,
    returnAssetIssued,
    scrapAsset
}