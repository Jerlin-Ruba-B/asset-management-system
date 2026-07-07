const { where } = require('sequelize');
const db = require('../models');
const Asset = db.Asset
const Employee = db.Employee


const getOverallDetails = async (req,res) => {
    try{
        const totalEmployees = await Employee.count({where:{status:"Active"}})
        const totalAssets = await Asset.count()
        const totalAssetIssued = await Asset.count({where:{status:"Issued"}})
        const totalAssetUnderMaintenance = await Asset.count({where:{status:"Under Maintenance"}})
        const totalAssetScrapped = await Asset.count({where:{status:"Scrapped"}})
        const totalAssetInstock = await Asset.count({where:{status:"In Stock"}})
         res.render("index",{totalEmployees,totalAssets,totalAssetIssued,totalAssetUnderMaintenance,totalAssetScrapped,totalAssetInstock})
    }
    catch(error){
        console.log(error.message)
        return res.status(500).json({message: 'Internal server error'});    
    }    
}

module.exports = getOverallDetails