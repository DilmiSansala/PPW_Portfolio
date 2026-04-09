const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');
const { protect } = require('../middleware/authMiddleware');

router.post('/dilmi', protect, async (req, res) => {
    try {
        let portfolio = await Portfolio.findOne({ userId: req.user._id });
        if (!portfolio) {
            portfolio = new Portfolio({ userId: req.user._id });
        }

        portfolio.intro = {
            fullName: "Dilmi Sansala",
            degree: "BSc (Hons) in Information Technology Specializing in Software Engineering",
            academicYear: "Final Year Undergraduate",
            phone: "0719208758",
            linkedin: "https://www.linkedin.com/in/dilmi-sansala-208b0231b/",
            github: "https://github.com/DilmiSansala",
            bio: "I am Dilmi Sansala, a final-year Software Engineering undergraduate with a strong interest in designing and developing practical software solutions that solve real-world problems. I enjoy working on both frontend and backend development and have gained experience through academic projects, self-learning, and industry exposure. I am passionate about building user-friendly, efficient, and reliable systems, and I am continuously improving my technical and professional skills to become a capable software engineer.",
            skills: [
                "JavaScript", "React.js", "Node.js", "Express.js", "MongoDB", "HTML", "CSS", "Tailwind CSS",
                "Java", "Python", "REST API development", "Git and GitHub", "Database design", "Problem solving", "Teamwork and communication"
            ],
            interests: [
                "Full-stack web development", "Software architecture and system design", "UI/UX design",
                "AI-powered software systems", "Mobile and web application development", "Learning new technologies", "Building real-world digital solutions"
            ],
            careerObjective: "My career objective is to become a skilled and innovative software engineer who can contribute to the design and development of high-quality software systems. I aim to strengthen my expertise in full-stack development, modern software engineering practices, and emerging technologies while working in a professional environment that allows continuous learning, teamwork, and career growth."
        };

        portfolio.reflection = {
            learnedTopics: "Through the PPW module, I learned significant professional communication standards including proper business writing, drafting formal emails, creating effective memos, and delivering impactful presentations.",
            improvedSkills: "My presentation and interview readiness improved the most. Learning the STAR template for interviews gave me confidence in structuring my experiences logically.",
            challenges: "Initially, formatting formal letters and correctly structuring business memos were challenging. Understanding the strict professional tone required practice.",
            futureImprovements: "I will use these skills in my future industry roles to communicate effectively with stakeholders and teammates. I plan to continue practicing my technical presentation skills."
        };

        portfolio.careerPlan = {
            shortTermGoals: ["Complete final year project with high distinction.", "Improve React and Node.js proficiency.", "Secure an internship/entry-level software engineering role."],
            mediumTermGoals: ["Gain full-stack development experience in an agile team.", "Contribute to open-source projects.", "Complete AWS Cloud Practitioner certification."],
            longTermGoals: ["Become a Senior Software Engineer.", "Lead a development team to build impactful software.", "Mentor junior developers."],
        };

        portfolio.cv = {
            summary: "A passionate Software Engineering undergraduate with a solid foundation in MERN stack development and problem solving.",
            technicalSkills: ["JavaScript", "React.js", "Node.js", "MongoDB", "Python", "Java"],
            softSkills: ["Communication", "Teamwork", "Problem Solving", "Time Management"],
            projects: [{ title: "IT4070 Portfolio Builder - MERN Stack Web App", description: "", technologies: [], link: "" }],
            experience: [{ company: "Software Engineering Intern at XYZ Corp (Anticipated)", role: "", startDate: "", endDate: "", description: "" }]
        };

        await portfolio.save();
        res.status(200).json({ message: "Dilmi's demo data seeded successfully", portfolio });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
