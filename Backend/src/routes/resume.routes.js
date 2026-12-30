const express = require("express");
const authMiddleware = require("../middlewares/auth.middleware");
const resumeController = require("../controllers/resume.controller");

const resumeRouter = express.Router();

/**
 * @route POST /api/resume/generate/:interviewId
 * @description Generate LaTeX resume using an existing interview report
 * @access Private
 */
resumeRouter.post("/generate/:interviewId", authMiddleware.authUser, resumeController.generateResumeController);


resumeRouter.get("/:interviewId", authMiddleware.authUser, resumeController.getResumeStatusController);


module.exports = resumeRouter;