"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn("Services", "serviceTypeId", {
      type: Sequelize.INTEGER,
      references: { model: "ServiceTypes", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });
    await queryInterface.addColumn("Reviews", "userId", {
      type: Sequelize.INTEGER,
      references: { model: "Users", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });
    await queryInterface.addColumn("Reviews", "serviceId", {
      type: Sequelize.INTEGER,
      references: { model: "Services", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });
    await queryInterface.addColumn("PhotoGalleries", "serviceId", {
      type: Sequelize.INTEGER,
      references: { model: "Services", key: "id" },
      onUpdate: "CASCADE",
      onDelete: "SET NULL",
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("Services", "serviceTypeId");
    await queryInterface.removeColumn("Reviews", "userId");
    await queryInterface.removeColumn("Reviews", "serviceId");
    await queryInterface.removeColumn("PhotoGalleries", "serviceId");
  },
};
