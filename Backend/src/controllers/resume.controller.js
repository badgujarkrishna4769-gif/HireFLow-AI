const mongoose = require("mongoose");

const interviewReportModel = require("../models/interviewReport.model");
const {generateLatexResume} = require("../services/ai.service")
const resumeCodeModel = require("../models/resume.model");

async function getResumeStatusController(req, res) {
    try {
        const { interviewId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(interviewId)) {
            return res.status(400).json({
                message: "Invalid interview report ID."
            });
        }

        const interviewReport = await interviewReportModel.findOne({
            _id: interviewId,
            user: req.user.id
        }).select("_id");

        if (!interviewReport) {
            return res.status(404).json({
                message: "Interview report not found."
            });
        }

        const resume = await resumeCodeModel.findOne({
            user_id: req.user.id,
            interview_report_id: interviewId
        }).select("_id updatedAt");

        return res.status(200).json({
            hasResume: !!resume,
            resumeUpdatedAt: resume?.updatedAt || null
        });

    } catch (error) {
        console.error("Error checking resume:", error);

        return res.status(500).json({
            message: "Unable to check resume status."
        });
    }
}

async function generateResumeController(req, res) {
    try {
        const { interviewId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(interviewId)) {
            return res.status(400).json({
                message: "Invalid interview report ID."
            });
        }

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

        const savedResume = await resumeCodeModel.findOneAndUpdate({
                user_id: req.user.id,
                interview_report_id: interviewId
            }, 
            { $set: { latexCode } },
            {
                new: true,
                upsert: true,
                runValidators: true,
                setDefaultsOnInsert: true
            }
        );

        return res.status(200).json({
            message: "Resume generated and saved successfully.",
            resumeId: savedResume._id,
            latexCode: savedResume.latexCode
        });

    } catch (error) {
        console.error("Error generating resume:", error);

        return res.status(500).json({
            message: "There was an error generating your resume."
        });
    }
}

module.exports = {getResumeStatusController,  generateResumeController};