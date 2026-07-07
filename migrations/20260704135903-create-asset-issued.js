'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('AssetIssued', {
       id: {
            type: Sequelize.INTEGER,
            primaryKey: true,
            autoIncrement: true,
            allowNull: false
        },
        assetId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
              model: 'Asset', 
              key: 'id' 
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT' 
        },
        employeeId: {
            type: Sequelize.INTEGER,
            allowNull: false,
            references:{
              model:'Employee',
              key:'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'RESTRICT' 
        },
        issuedDate: {
            type: Sequelize.DATEONLY,
            allowNull: false
        },
        returnedDate:{
            type: Sequelize.DATEONLY,
            allowNull: true
        },
        returnReason:{
            type: Sequelize.ENUM('Upgrade', 'Repair','Resignation'),
            allowNull: true
        },
        status:{
          type: Sequelize.ENUM('Issued', 'Returned'),
          allowNull: false,
          defaultValue: 'Issued'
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
    await queryInterface.dropTable('AssetIssued');
  }
};
