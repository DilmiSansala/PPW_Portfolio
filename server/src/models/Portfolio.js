const mongoose = require('mongoose');

const PortfolioSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, default: "My PPW Portfolio" },
    intro: {
        fullName: { type: String, default: "" },
        degree: { type: String, default: "" },
        academicYear: { type: String, default: "" },
        bio: { type: String, default: "" },
        skills: { type: [String], default: [] },
        interests: { type: [String], default: [] },
        careerObjective: { type: String, default: "" },
        email: { type: String, default: "" },
        phone: { type: String, default: "" },
        linkedin: { type: String, default: "" },
        github: { type: String, default: "" },
        profileImage: { type: String, default: "" }
    },
    reflection: {
        learnedTopics: { type: String, default: "" },
        improvedSkills: { type: String, default: "" },
        challenges: { type: String, default: "" },
        futureImprovements: { type: String, default: "" }
    },
    careerPlan: {
        shortTermGoals: { type: [String], default: [] },
        mediumTermGoals: { type: [String], default: [] },
        longTermGoals: { type: [String], default: [] },
        actionItems: [
            {
                goal: String,
                action: String,
                timeline: String,
                outcome: String
            }
        ]
    },
    cv: {
        summary: { type: String, default: "" },
        education: [
            {
                institute: String,
                qualification: String,
                startDate: String,
                endDate: String,
                description: String
            }
        ],
        technicalSkills: { type: [String], default: [] },
        softSkills: { type: [String], default: [] },
        projects: [
            {
                title: String,
                description: String,
                technologies: [String],
                link: String
            }
        ],
        experience: [
            {
                company: String,
                role: String,
                startDate: String,
                endDate: String,
                description: String
            }
        ],
        achievements: { type: [String], default: [] },
        references: { type: [String], default: [] }
    },
    certificates: [
        {
            title: String,
            issuer: String,
            completionDate: String,
            skillType: String,
            fileUrl: String,
            note: String
        }
    ],
    status: {
        type: String,
        enum: ["draft", "completed"],
        default: "draft"
    }
}, { timestamps: true });

module.exports = mongoose.model('Portfolio', PortfolioSchema);
