const {DataTypes} = require('sequelize');

module.exports = (sequelize, DataTypes) => {
const Employee = sequelize.define("Employee",{
    id:{
        type:DataTypes.INTEGER,
        primaryKey:true,
        autoIncrement:true
    },
    employeeCode:{
        type:DataTypes.STRING,
        allowNull:false
    },
    name:{
        type:DataTypes.STRING,
        allowNull:false
    },
    branch:{
        type:DataTypes.STRING,
        allowNull:false
    },
    status:{
        type:DataTypes.STRING,
        defaultValue:'Active'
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
    tableName: 'Employee',
    freezeTableName: true
});

Employee.associate = (models) => {
    Employee.hasMany(models.AssetIssued,{
        foreignKey:"employeeId",
        as:"assetIssued"
    })
}

return Employee;
}
