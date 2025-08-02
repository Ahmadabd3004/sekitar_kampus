const { ServiceType } = require("../models");

// CREATE: Membuat ServiceType baru (Admin Only)
exports.createServiceType = async (req, res) => {
  try {
    const { name, description } = req.body;
    const newServiceType = await ServiceType.create({ name, description });
    res
      .status(201)
      .json({
        message: "Service Type berhasil dibuat.",
        serviceType: newServiceType,
      });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ: Mendapatkan semua ServiceType (Publik)
exports.getAllServiceTypes = async (req, res) => {
  try {
    const serviceTypes = await ServiceType.findAll();
    res.status(200).json(serviceTypes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// READ: Mendapatkan satu ServiceType berdasarkan ID (Publik)
exports.getServiceTypeById = async (req, res) => {
  try {
    const serviceType = await ServiceType.findByPk(req.params.id);
    if (!serviceType) {
      return res.status(404).json({ message: "Service Type tidak ditemukan." });
    }
    res.status(200).json(serviceType);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// UPDATE: Mengubah ServiceType berdasarkan ID (Admin Only)
exports.updateServiceType = async (req, res) => {
  try {
    const { name, description } = req.body;
    const serviceType = await ServiceType.findByPk(req.params.id);
    if (!serviceType) {
      return res.status(404).json({ message: "Service Type tidak ditemukan." });
    }
    serviceType.name = name || serviceType.name;
    serviceType.description = description || serviceType.description;
    await serviceType.save();
    res
      .status(200)
      .json({ message: "Service Type berhasil diperbarui.", serviceType });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// DELETE: Menghapus ServiceType berdasarkan ID (Admin Only)
exports.deleteServiceType = async (req, res) => {
  try {
    const serviceType = await ServiceType.findByPk(req.params.id);
    if (!serviceType) {
      return res.status(404).json({ message: "Service Type tidak ditemukan." });
    }
    await serviceType.destroy();
    res.status(200).json({ message: "Service Type berhasil dihapus." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
