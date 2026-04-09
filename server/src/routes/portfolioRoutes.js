const express = require('express');
const router = express.Router();
const {
    getPortfolio,
    updateIntro,
    updateReflection,
    updateCareerPlan,
    updateCV,
    addCertificate,
    deleteCertificate
} = require('../controllers/portfolioController');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.route('/')
    .get(protect, getPortfolio);

router.put('/intro', protect, updateIntro);
router.put('/reflection', protect, updateReflection);
router.put('/career-plan', protect, updateCareerPlan);
router.put('/cv', protect, updateCV);

router.post('/certificates', protect, upload.single('file'), addCertificate);
router.delete('/certificates/:id', protect, deleteCertificate);

module.exports = router;
