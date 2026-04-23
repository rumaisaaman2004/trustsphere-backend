const Donation = require('../models/donationModel');

// @desc    Create donation
// @route   POST /api/donations
const createDonation = async (req, res) => {
  try {
    const { donorName, amount, purpose, date } = req.body;
    const donation = await Donation.create({
      donorName,
      amount,
      purpose,
      date,
      userId: req.user.id,
    });
    res.status(201).json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all donations
// @route   GET /api/donations
const getDonations = async (req, res) => {
  try {
    const donations = await Donation.findAll({
      where: { userId: req.user.id },
      order: [['createdAt', 'DESC']],
    });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single donation
// @route   GET /api/donations/:id
const getDonationById = async (req, res) => {
  try {
    const donation = await Donation.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update donation
// @route   PUT /api/donations/:id
const updateDonation = async (req, res) => {
  try {
    const donation = await Donation.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    await donation.update(req.body);
    res.json(donation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete donation
// @route   DELETE /api/donations/:id
const deleteDonation = async (req, res) => {
  try {
    const donation = await Donation.findOne({
      where: { id: req.params.id, userId: req.user.id },
    });
    if (!donation) {
      return res.status(404).json({ message: 'Donation not found' });
    }
    await donation.destroy();
    res.json({ message: 'Donation deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createDonation,
  getDonations,
  getDonationById,
  updateDonation,
  deleteDonation,
};
