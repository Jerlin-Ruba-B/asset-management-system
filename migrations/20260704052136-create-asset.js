'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('Asset', {
      id:{
        type:Sequelize.INTEGER,
        primaryKey:true,
        autoIncrement:true,
        allowNull:false
    },
    assetCode:{
        type:Sequelize.STRING,
        allowNull:false,
        unique:true
    },
    serialNumber:{
        type:Sequelize.STRING,
        allowNull:false,
        unique:true
    },
    assetCategoryId:{
        type:Sequelize.INTEGER,
        allowNull:false,
        references: {
            model: 'AssetCategory',
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'RESTRICT'
    },
    make:{
        type:Sequelize.STRING,
        allowNull:false
    },
     model:{
        type:Sequelize.STRING,
        allowNull:false
    },
     purchaseDate:{
        type:Sequelize  .DATEONLY,
        allowNull:false
    },
     purchaseValue:{
        type:Sequelize.DECIMAL(10, 2),
        allowNull:false
    },
     branch:{
        type:Sequelize.STRING,
        allowNull:false
    },
     status:{
        type:Sequelize.ENUM('In Stock', 'Issued', 'Under Maintenance', 'Scrapped'),
        defaultValue:'In Stock',
        allowNull:false
    },
    createdAt: {
        type: Sequelize.DATE,
        allowNull: false
      },
      updatedAt: {
          type: Sequelize.DATE,
        allowNull: false
      }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('Asset');
  }
};
