"use strict";
const bcrypt = require("bcryptjs");

module.exports = {
  up: async (queryInterface, Sequelize) => {
    const hashedPassword = await bcrypt.hash("password123", 10);

    // 1. Buat Pengguna dengan ID yang sudah ditentukan
    await queryInterface.bulkInsert(
      "Users",
      [
        // Pengguna Biasa (ID: 1)
        {
          id: 1,
          firstName: "Budi",
          lastName: "Santoso",
          email: "budi.user@example.com",
          password: hashedPassword,
          role: "user",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        // Pemilik Jasa 1 (ID: 2)
        {
          id: 2,
          firstName: "Citra",
          lastName: "Wijaya",
          email: "citra.jasa@example.com",
          password: hashedPassword,
          role: "jasa",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        // Pemilik Jasa 2 (ID: 3)
        {
          id: 3,
          firstName: "Doni",
          lastName: "Pratama",
          email: "doni.jasa@example.com",
          password: hashedPassword,
          role: "jasa",
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );

    // 2. Buat Jasa/Layanan dengan ID yang sudah ditentukan
    await queryInterface.bulkInsert(
      "Services",
      [
        {
          id: 1,
          name: "Citra Fotocopy & Printing",
          address: "Jl. Kampus Merdeka No. 1",
          description: "Cepat, murah, dan lengkap. Buka 24 jam.",
          serviceTypeId: 1, // ID Fotokopi
          userId: 2, // ID Milik Citra
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 2,
          name: "Doni Laundry Kilat",
          address: "Jl. Mahasiswa No. 45",
          description: "Cuci bersih, wangi, dan cepat. Antar jemput gratis.",
          serviceTypeId: 2, // ID Laundry
          userId: 3, // ID Milik Doni
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );

    // 3. Buat Review
    await queryInterface.bulkInsert(
      "Reviews",
      [
        {
          comment: "Pelayanannya ramah dan hasilnya bagus!",
          rating: 5,
          userId: 1, // ID Milik Budi
          serviceId: 1, // ID Jasa milik Citra
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          comment: "Cuciannya kurang wangi.",
          rating: 3,
          userId: 1, // ID Milik Budi
          serviceId: 2, // ID Jasa milik Doni
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {}
    );
  },

  down: async (queryInterface, Sequelize) => {
    // Urutan penghapusan dibalik dari urutan pembuatan
    await queryInterface.bulkDelete("Reviews", null, {});
    await queryInterface.bulkDelete("Services", null, {});
    await queryInterface.bulkDelete("Users", null, {});
  },
};
