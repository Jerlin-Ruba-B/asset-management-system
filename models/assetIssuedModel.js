const {DataTypes} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    const AssetIssued = sequelize.define('AssetIssued', {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        assetId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        employeeId: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        issuedDate: {
            type: DataTypes.DATE,
            allowNull: false
        },
        returnedDate:{
            type: DataTypes.DATE,
            allowNull: true
        },
        returnReason:{
            type: DataTypes.ENUM('Upgrade', 'Repair','resignation'),
            allowNull: true
        },
        status:{
                type: DataTypes.ENUM('Issued', 'Returned'),
                allowNull: false,
                defaultValue: 'Issued'  
            },
        createdAt: {
            type: DataTypes.DATE,
            allowNull: false
        },
        updatedAt: {
            type: DataTypes.DATE,
            allowNull: false
        }
    }, {
        tableName: 'AssetIssued',
        freezeTableName: true
    });

    AssetIssued.associate = (models) => {
    AssetIssued.belongsTo(models.Employee, {
        foreignKey: 'employeeId',
        as: 'employee'
    }); 

    AssetIssued.belongsTo(models.Asset, {
        foreignKey: 'assetId',
        as: 'asset'
    }); 

    }

    return AssetIssued;
};  