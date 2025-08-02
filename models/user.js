"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {
      // User memiliki banyak Review
      User.hasMany(models.Review, { foreignKey: "userId" });
      // User (jika rolenya 'jasa') memiliki satu Service
      User.hasOne(models.Service, { foreignKey: "userId" });
    }
  }
  User.init(
    {
      // Hapus username, kita akan gunakan nama & email
      firstName: DataTypes.STRING,
      lastName: DataTypes.STRING,
      email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
          isEmail: true,
        },
      },
      password: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      role: {
        type: DataTypes.ENUM("user", "jasa"),
        defaultValue: "user",
        allowNull: false,
      },
    },
    {
      sequelize,
      modelName: "User",
    }
  );
  return User;
};
