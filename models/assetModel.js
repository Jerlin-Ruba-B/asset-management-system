const {DataTypes} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
const Asset = sequelize.define("Asset",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    assetCode:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    serialNumber:{
        type:DataTypes.STRING,
        allowNull:false,
        unique:true
    },
    assetCategoryId:{
        type:DataTypes.INTEGER,
        allowNull:false
    },
    make:{
        type:DataTypes.STRING,
        allowNull:false
    },
     model:{
        type:DataTypes.STRING,
        allowNull:false
    },
     purchaseDate:{
        type:DataTypes.DATEONLY,
        allowNull:false
    },
     purchaseValue:{
        type:DataTypes.DECIMAL(10, 2),
        allowNull:false
    },
     branch:{
        type:DataTypes.STRING,
        allowNull:false
    },
     status:{
        type:DataTypes.ENUM('In Stock', 'Issued', 'Under Maintenance', 'Scrapped'),
        defaultValue:'In Stock'
    },
    createdAt: {
        type: DataTypes.DATE,
        allowNull: false
      },
      updatedAt: {
          type: DataTypes.DATE,
        allowNull: false
      }
},{
    tableName: 'Asset',
    freezeTableName: true
});

//Association
Asset.associate = (models) => {
    Asset.belongsTo(models.AssetCategory, {
        foreignKey: 'assetCategoryId',
        as: 'assetCategory'
    });
}

Asset.associate = (models) =>{
    Asset.hasMany(models.AssetIssued,{
        foreignKey:"assetId",
        as:"assetIssued"
    })
}


return Asset;
}   