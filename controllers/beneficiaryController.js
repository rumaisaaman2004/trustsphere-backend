const Beneficiary = require('../models/beneficiaryModel');

const createBeneficiary = async (req, res) => {
  try {
    const { name, category, supportType, status } = req.body;
    const beneficiary = await Beneficiary.create({
      name,
      category,
      supportType,
      status: status || 'Active',
      userId: req.user.id,
    });
    res.status(201).json(beneficiary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBeneficiaries = async (req, res) => {
  try {
    const beneficiaries = await Beneficiary.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json(beneficiaries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBeneficiaryById = async (req, res) => {
  try {
    const beneficiary = await Beneficiary.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!beneficiary) {
      return res.status(404).json({ message: 'Beneficiary not found' });
    }
    res.json(beneficiary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBeneficiary = async (req, res) => {
  try {
    const beneficiary = await Beneficiary.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!beneficiary) {
      return res.status(404).json({ message: 'Beneficiary not found' });
    }
    await beneficiary.update(req.body);
    res.json(beneficiary);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteBeneficiary = async (req, res) => {
  try {
    const beneficiary = await Beneficiary.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!beneficiary) {
      return res.status(404).json({ message: 'Beneficiary not found' });
    }
    await beneficiary.destroy();
    res.json({ message: 'Beneficiary deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBeneficiary,
  getBeneficiaries,
  getBeneficiaryById,
  updateBeneficiary,
  deleteBeneficiary,
};
