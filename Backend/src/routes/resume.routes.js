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

/**
 * @route POST /api/resume/compile-old/:interviewId
 * @description Compile the previously generated LaTeX resume
 * @access Private
 */
resumeRouter.post("/compile-old/:interviewId", authMiddleware.authUser, resumeController.compileOldResumeController);

/**
 * @route GET /api/resume/:interviewId
 * @description Get the generated resume of corresponding interview report
 * @access Private
 */
resumeRouter.get("/:interviewId", authMiddleware.authUser, resumeController.getResumeStatusController);


module.exports = resumeRouter;