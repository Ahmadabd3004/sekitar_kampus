"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Menambah kolom ke tabel Users
    await queryInterface.addColumn("Users", "firstName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("Users", "lastName", {
      type: Sequelize.STRING,
      allowNull: true,
    });
    await queryInterface.addColumn("Users", "role", {
      type: Sequelize.ENUM("user", "jasa"),
      defaultValue: "user",
      allowNull: false,
    });

    // Menambah kolom foreign key ke tabel Services
    await queryInterface.addColumn("Services", "userId", {
      type: Sequelize.INTEGER,
      references: {
        model: "Users", // Nama tabel target
        key: "id",
      },
      onUpdate: "CASCADE",
      onDelete: "CASCADE", // Jika user dihapus, service-nya juga terhapus
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn("Users", "firstName");
    await queryInterface.removeColumn("Users", "lastName");
    await queryInterface.removeColumn("Users", "role");
    await queryInterface.removeColumn("Services", "userId");
  },
};
