const express = require('express');
const router = express.Router();
const {
  createBeneficiary,
  getBeneficiaries,
  getBeneficiaryById,
  updateBeneficiary,
  deleteBeneficiary,
} = require('../controllers/beneficiaryController');
const authMiddleware = require('../middlewares/authMiddleware');

router.use(authMiddleware);

router.post('/', createBeneficiary);
router.get('/', getBeneficiaries);
router.get('/:id', getBeneficiaryById);
router.put('/:id', updateBeneficiary);
router.delete('/:id', deleteBeneficiary);

module.exports = router;
