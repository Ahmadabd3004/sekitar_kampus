"use strict";

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert(
      "ServiceTypes",
      [
        {
          id: 1, // Tentukan ID secara manual
          name: "Fotokopi",
          description: "Jasa fotokopi, jilid, dan cetak dokumen.",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2, // Tentukan ID secara manual
          name: "Laundry",
          description: "Jasa cuci dan setrika pakaian.",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 3, // Tentukan ID secara manual
          name: "Warung Makan",
          description: "Tempat makan dengan harga terjangkau.",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete("ServiceTypes", null, {});
  },
};
