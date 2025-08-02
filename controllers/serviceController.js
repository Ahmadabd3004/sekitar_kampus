const { Service, ServiceType, Review, PhotoGallery } = require("../models");

exports.createService = async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.status(201).json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getAllServices = async (req, res) => {
  try {
    const services = await Service.findAll({
      include: [
        { model: ServiceType },
        { model: Review },
        { model: PhotoGallery },
      ],
    });
    res.status(200).json(services);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getServiceById = async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id, {
      include: [
        { model: ServiceType },
        { model: Review },
        { model: PhotoGallery },
      ],
    });
    if (service) {
      res.status(200).json(service);
    } else {
      res.status(404).json({ message: "Service not found" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.getMyService = async (req, res) => {
  try {
    // req.user.id didapat dari token otentikasi
    const service = await Service.findOne({
      where: { userId: req.user.id },
      include: [ServiceType, PhotoGallery], // Sertakan data terkait
    });

    if (!service) {
      return res.status(404).json({
        message: "Anda belum memiliki data jasa. Silakan buat terlebih dahulu.",
      });
    }

    res.json(service);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update detail jasa milik user yang sedang login
exports.updateMyService = async (req, res) => {
  try {
    const { name, description, serviceTypeId, address } = req.body;
    const service = await Service.findOne({ where: { userId: req.user.id } });

    if (!service) {
      return res.status(404).json({ message: "Jasa tidak ditemukan." });
    }

    // Update data
    service.name = name || service.name;
    service.description = description || service.description;
    service.serviceTypeId = serviceTypeId || service.serviceTypeId;
    service.address = address || service.address;

    await service.save();
    res.json({ message: "Data jasa berhasil diperbarui.", service });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Menambah foto ke galeri jasa milik user yang sedang login
exports.addPhotoToMyService = async (req, res) => {
  try {
    const service = await Service.findOne({ where: { userId: req.user.id } });
    if (!service) {
      return res.status(404).json({ message: "Jasa tidak ditemukan." });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Mohon upload file gambar." });
    }

    // Buat entri baru di PhotoGallery
    const newPhoto = await PhotoGallery.create({
      serviceId: service.id,
      url: req.file.path, // Simpan path file yang di-upload
      description: req.body.description || "",
    });

    res
      .status(201)
      .json({ message: "Foto berhasil ditambahkan.", photo: newPhoto });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
exports.createMyService = async (req, res) => {
  try {
    const userId = req.user.id; // Diambil dari token

    // 1. Cek apakah user ini sudah punya jasa
    const existingService = await Service.findOne({
      where: { userId: userId },
    });
    if (existingService) {
      return res
        .status(400)
        .json({
          message:
            "Anda sudah memiliki data jasa. Silakan gunakan endpoint PUT untuk mengedit.",
        });
    }

    // 2. Jika belum, buat jasa baru
    const newService = await Service.create({
      ...req.body, // Ambil data dari body (name, address, dll)
      userId: userId, // Tautkan dengan ID user yang login
    });

    res
      .status(201)
      .json({ message: "Data jasa berhasil dibuat.", service: newService });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
