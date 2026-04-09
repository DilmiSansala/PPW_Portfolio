const Portfolio = require('../models/Portfolio');

exports.getPortfolio = async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({ userId: req.user._id });
        if (!portfolio) {
            portfolio = await Portfolio.create({ userId: req.user._id });
        }
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateIntro = async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({ userId: req.user._id });
        if (!portfolio) {
            portfolio = await Portfolio.create({ userId: req.user._id, intro: req.body });
        } else {
            portfolio.intro = req.body;
            await portfolio.save();
        }
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateReflection = async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ userId: req.user._id });
        portfolio.reflection = req.body;
        await portfolio.save();
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateCareerPlan = async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ userId: req.user._id });
        portfolio.careerPlan = req.body;
        await portfolio.save();
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateCV = async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ userId: req.user._id });
        portfolio.cv = req.body;
        await portfolio.save();
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.addCertificate = async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ userId: req.user._id });
        let fileUrl = '';
        if (req.file) {
            fileUrl = `http://localhost:${process.env.PORT || 5000}/uploads/${req.file.filename}`;
        }

        const newCertificate = {
            ...req.body,
            fileUrl
        };

        portfolio.certificates.push(newCertificate);
        await portfolio.save();
        res.status(201).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteCertificate = async (req, res) => {
    try {
        const portfolio = await Portfolio.findOne({ userId: req.user._id });
        portfolio.certificates = portfolio.certificates.filter(cert => cert._id.toString() !== req.params.id);
        await portfolio.save();
        res.status(200).json(portfolio);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
