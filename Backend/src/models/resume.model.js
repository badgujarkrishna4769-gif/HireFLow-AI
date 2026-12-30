const { default: mongoose } = require("mongoose");

const resumeCodeSchema = new mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "user_id is required."],
        ref: "users"
    },
    interview_report_id: {
        type: mongoose.Schema.Types.ObjectId,
        required: [true, "interview_report_id is required."],
        ref: "InterviewReport"
    },
    latexCode: {
        type: String,
        required: [true, "Latex code is required."]
    },
}, {
    timestamps: true
});

const resumeCodeModel = mongoose.model("resumeCode", resumeCodeSchema);

module.exports = resumeCodeModel;