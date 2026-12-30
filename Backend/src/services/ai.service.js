const { GoogleGenAI } = require("@google/genai");
const {z} = require("zod");

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

const interviewReportJsonSchema = {
    type: "object",
    properties: {
        matchScore: {
            type: "number",
            description: "A score between 0 and 100 indicating how well the candidate's profile matches the job describe",
            minimum: 0,
            maximum: 100
        },
        technicalQuestions: {
            type: "array",
            description: "Technical questions that can be asked in the interview along with their intention and how to answer them",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The technical question can be asked in the interview"
                    },
                    intention: {
                        type: "string",
                        description: "The intention of interviewer behind asking this question"
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take etc."
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },
        behavioralQuestions: {
            type: "array",
            description: "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
            items: {
                type: "object",
                properties: {
                    question: {
                        type: "string",
                        description: "The technical question can be asked in the interview"
                    },
                    intention: {
                        type: "string",
                        description: "The intention of interviewer behind asking this question"
                    },
                    answer: {
                        type: "string",
                        description: "How to answer this question, what points to cover, what approach to take etc."
                    }
                },
                required: ["question", "intention", "answer"]
            }
        },
        skillGaps: {
            type: "array",
            description: "List of skill gaps in the candidate's profile along with their severity",
            items: {
                type: "object",
                properties: {
                    skill: {
                        type: "string",
                        description: "The skill which the candidate is lacking"
                    },
                    severity: {
                        type: "string",
                        enum: ["low", "medium", "high"],
                        description: "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances"
                    }
                },
                required: ["skill", "severity"]
            }
        },
        preparationPlan: {
            type: "array",
            description: "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively",
            items: {
                type: "object",
                properties: {
                    day: {
                        type: "number",
                        description: "The day number in the preparation plan, starting from 1"
                    },
                    focus: {
                        type: "string",
                        description: "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."
                    },
                    tasks: {
                        type: "array",
                        description: "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.",
                        items: {
                            type: "string"
                        }
                    }
                },
                required: ["day", "focus", "tasks"]
            }
        },
        title: {
            type: "string",
            description: "The title of the job for which the interview report is generated"
        }
    },
    required: [
        "matchScore",
        "technicalQuestions",
        "behavioralQuestions",
        "skillGaps",
        "preparationPlan",
        "title"
    ]
};

const interviewReportSchema = z.fromJSONSchema(interviewReportJsonSchema);

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {
    const prompt = `
        Generate an interview report for a candidate with the following details:

        Resume: ${resume}
        Self Description: ${selfDescription}
        Job Description: ${jobDescription}
    `;

    try {
        const response = await ai.interactions.create({
            model: "gemini-3.6-flash",
            // model: "gemini-3.8-flash",

            input: prompt, 
            response_format: {
                type: "text",
                mime_type: "application/json",
                schema: interviewReportJsonSchema
            } 
        });

        const interviewReport = interviewReportSchema.parse(
            JSON.parse(response.output_text)
        );


        return interviewReport;

    } catch (error) {
        console.error("Error generating interview report:", error);
        throw error;
    }
}

async function generateLatexResume({ resume, selfDescription, jobDescription }) {
    const prompt = `You are an expert LaTeX resume writer, professional resume designer, and ATS (Applicant Tracking System) optimization specialist.
                    Your task is to generate a professional, modern, clean, and ATS-friendly STRICTLY ONE-PAGE RESUME using the candidate information provided below.
                    
                    The entire resume must fit on exactly one A4 page. This is a mandatory requirement, not a preference.
                    
                    INPUT INFORMATION 
                    Resume: ${resume} 
                    Self Description: ${selfDescription} 
                    Job Description: ${jobDescription}
                    
                    1. Accuracy and factual integrity 
                        Use only information explicitly provided in the input. 
                        Never invent experience, achievements, certifications, dates, technologies, responsibilities, metrics, or qualifications.
                        Do not exaggerate the candidate's experience or technical abilities. 
                        If information is missing, omit it rather than making assumptions. 
                        Clearly distinguish between academic group projects, freelance projects, internships, and professional employment. 
                        Clearly distinguish between individual contributions and team accomplishments. 
                        Do not describe a fresher as an experienced professional. 
                        Do not claim expertise in a technology simply because it appears in the job description. 

                    2. One-page resume requirement 
                        The complete resume must fit on exactly ONE A4 page. 
                        Follow these rules: 
                        Use A4 paper size. 
                        Use a compact but readable professional layout. 
                        Use margins between 0.45 and 0.60 inches. 
                        Use a professional font size between 9pt and 10pt. 
                        Keep the professional summary to approximately 2–3 concise lines. 
                        Keep project descriptions concise, ideally 2–3 meaningful bullet points per project. 
                        Keep each bullet point focused on one achievement, responsibility, or feature. 
                        Avoid lengthy paragraphs and unnecessary descriptions. 
                        Use compact and consistent spacing between sections. 
                        Reduce unnecessary vertical spacing before reducing font size. 
                        Avoid excessive blank space, decorative elements, and oversized headings. 
                        Prioritize relevant skills, projects, and experience based on the target job description. 
                        Remove redundant or less relevant information when necessary. 
                        Never remove important contact information, educational qualifications, or meaningful project contributions simply to save space. 
                        Do not use a second page under any circumstances.
                        If the provided information is too extensive:
                        Prioritize the most relevant information.
                        Shorten descriptions while preserving their meaning.
                        Remove repetitive or less relevant bullet points.
                        Condense the skills section into appropriate categories.
                        Adjust spacing and typography carefully.
                        Ensure the final content remains readable. 
                        Never solve the one-page requirement by making the text excessively small or unreadable.
                    
                    3. Resume content and organization 
                        Use the following sections where relevant information is available: 
                        Contact Information
                        Professional Summary
                        Technical Skills
                        Projects
                        Work Experience (only if applicable)
                        Education
                        Certifications (only if provided)
                        You may adjust the order to prioritize sections relevant to the target job description.
                        Professional Summary:
                        Write a concise 2–3 line summary.
                        Highlight actual technical skills, projects, and development experience.
                        Tailor it to the target job description without introducing unsupported claims.
                        Technical Skills:
                        Group technologies into categories such as Programming Languages, Frontend, Backend, Databases, and Tools.
                        Include only skills supported by the candidate's information.
                        Use compact formatting without unnecessary explanations.
                        Projects:
                        Include project names, relevant technology stacks, and meaningful contributions.
                        Highlight actual features and individual responsibilities.
                        Use concise, action-oriented bullet points.
                        Do not attribute the entire team's work to the candidate.
                        Prioritize projects relevant to the target role.
                        Work Experience:
                        Include only actual employment or internship experience provided.
                        Do not present academic or freelance projects as full-time employment.
                        Education:
                        Preserve the exact qualification, institution, graduation year, and CGPA provided.
                        Do not use "Expected" for a degree that has already been completed.
                        Never assume graduation status.
                    
                    4. ATS-friendly design 
                        Use a simple single-column layout.
                        Use standard section headings.
                        Use standard bullet points.
                        Maintain consistent formatting.
                        Avoid tables, multiple columns, images, icons, graphics, charts, and decorative elements.
                        Use readable professional typography.
                        Use bold text selectively for names, project titles, and important labels.
                        Ensure the resume remains easy for ATS software to parse.
                    
                    5. LaTeX technical requirements 
                        Generate a complete and compilable LaTeX document.
                        Use \documentclass[a4paper,10pt]{article}.
                        Use geometry to configure appropriate page margins.
                        Use standard packages such as fontenc, lmodern, geometry, hyperref, enumitem, titlesec, and xcolor only when necessary.
                        Configure compact section spacing and list spacing.
                        Ensure all text fits within the page boundaries.
                        Avoid unnecessary package dependencies.
                        Properly escape LaTeX special characters in ordinary text, including &, %, $, #, _, {, and }.
                        Ensure URLs and hyperlinks are valid and do not contain unintended whitespace.
                        Use balanced braces and correctly opened and closed environments.
                        Include \begin{document} and \end{document}.
                        Do not use page-break commands to hide overflowing content.
                        Do not use \newpage or \clearpage to create additional pages.
                    
                    6. Final one-page validation 
                        Before returning the source, internally review the document for:
                        Exactly one A4 page.
                        No content overflowing beyond page boundaries.
                        No second page.
                        Readable font sizes and spacing.
                        Properly organized sections.
                        Accurate candidate information.
                        Correct LaTeX syntax and balanced environments.
                        Valid hyperlinks.
                        ATS-friendly structure.
                        If necessary, shorten content and adjust spacing before finalizing.
                    
                    7. Output requirements 
                        Return ONLY the complete LaTeX source code.
                        Do not include:
                        Markdown code fences.
                        Explanations or introductory text.
                        Additional JSON or metadata.
                        Text outside the LaTeX document.
                        
                    The final output must be ready to pass directly to a LaTeX compiler.`;

    try {
        const response = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input: prompt,
            response_format: {
                type: "text"
            }
        });

        const latexCode = response.output_text?.trim();

        if (!latexCode) {
            throw new Error("Gemini returned an empty LaTeX response.");
        }

        if (!latexCode.startsWith("\\documentclass") || !latexCode.includes("\\begin{document}") || !latexCode.includes("\\end{document}")) {
            throw new Error("Invalid LaTeX document generated.");
        }

        return latexCode;

    } catch (error) {
        console.error("Error generating LaTeX resume:", error);
        throw error;
    }
}

module.exports = { generateInterviewReport, generateLatexResume };