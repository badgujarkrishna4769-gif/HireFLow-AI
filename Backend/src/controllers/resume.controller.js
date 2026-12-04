const mongoose = require("mongoose");

const interviewReportModel = require("../models/interviewReport.model");
const {generateLatexResume} = require("../services/ai.service")

async function generateResumeController(req, res) {
    try {
        const { interviewId } = req.params;

        // if (!mongoose.Types.ObjectId.isValid(interviewId)) {
        //     return res.status(400).json({
        //         message: "Invalid interview report ID."
        //     });
        // }

        const interviewReport = await interviewReportModel.findOne({
            _id: interviewId,
            user: req.user.id
        }).select("resume selfDescription jobDescription");

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            });
        }

        const latexCode = await generateLatexResume({
            resume: interviewReport.resume,
            selfDescription: interviewReport.selfDescription,
            jobDescription: interviewReport.jobDescription
        });

        return res.status(200).json({
            message: "LaTeX resume generated successfully.",
            latexCode
        });

    } catch (error) {
        console.error("Error generating resume:", error);

        return res.status(500).json({
            message: "There was an error generating your resume."
        });
    }
}

module.exports = {generateResumeController};