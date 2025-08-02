"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Service extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Service.belongsTo(models.ServiceType, { foreignKey: "serviceTypeId" });
      Service.hasMany(models.Review, { foreignKey: "serviceId" });
      Service.hasMany(models.PhotoGallery, { foreignKey: "serviceId" });
      Service.belongsTo(models.User, { foreignKey: "userId" });
    }
  }
  Service.init(
    {
      name: DataTypes.STRING,
      email: DataTypes.STRING,
      address: DataTypes.STRING,
      latitude: DataTypes.DECIMAL,
      longitude: DataTypes.DECIMAL,
      description: DataTypes.TEXT,
      phoneNumber: DataTypes.STRING,
      openingHours: DataTypes.STRING,
      closingHours: DataTypes.STRING,
    },
    {
      sequelize,
      modelName: "Service",
    }
  );
  return Service;
};
