const {DataTypes} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    const AssetCategory = sequelize.define("AssetCategory",{
        id:{
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowedNull: false
        },
        categoryName:{
            type: DataTypes.STRING,
            allowNull: false
        },
        status:{
            type: DataTypes.STRING,
            allowNull: false,
            defaultValue: 'Active'      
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
    tableName:'AssetCategory',
    freezeTableName: true
})

AssetCategory.associate = (models) => {
    AssetCategory.hasMany(models.Asset, {
        foreignKey: 'assetCategoryId',
        as: 'assets'
    }); 
}

return AssetCategory;
}