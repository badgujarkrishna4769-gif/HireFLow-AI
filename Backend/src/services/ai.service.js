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


const prompt = String.raw`You are an expert LaTeX resume writer, professional resume designer, and ATS (Applicant Tracking System) optimization specialist.
                          Your task is to generate a professional, modern, clean, and ATS-friendly STRICTLY ONE-PAGE RESUME using the candidate information provided below.
                          The entire resume must fit on exactly ONE A4 page. This is mandatory.
                          
                          INPUT INFORMATION
                          Resume: ${resume}
                          Self Description: ${selfDescription}
                          Job Description: ${jobDescription}
                          
                          1. ACCURACY AND FACTUAL INTEGRITY
                          - Use only information explicitly provided in the input.
                          - Never invent experience, achievements, certifications, dates, technologies, responsibilities, metrics, or qualifications.
                          - Do not exaggerate the candidate's experience or technical abilities.
                          - If information is missing, omit it rather than making assumptions.
                          - Clearly distinguish between academic group projects, freelance projects, internships, and professional employment.
                          - Clearly distinguish between individual contributions and team accomplishments.
                          - Do not describe a fresher as an experienced professional.
                          - Do not claim expertise in a technology simply because it appears in the job description.
                          
                          2. ONE-PAGE RESUME REQUIREMENT
                          The complete resume must fit on exactly ONE A4 page.
                          
                          Follow these rules:
                          - Use A4 paper size.
                          - Use margins between 0.45 and 0.60 inches.
                          - Use a professional font size between 9pt and 10pt.
                          - Keep the professional summary to approximately 2–3 concise lines.
                          - Keep project descriptions concise, ideally 2–3 meaningful bullet points per project.
                          - Keep each bullet focused on one achievement, responsibility, or feature.
                          - Avoid lengthy paragraphs and unnecessary descriptions.
                          - Use compact and consistent spacing between sections.
                          - Reduce unnecessary vertical spacing before reducing font size.
                          - Avoid excessive blank space, decorative elements, and oversized headings.
                          - Prioritize relevant skills, projects, and experience based on the target job description.
                          - Remove redundant or less relevant information when necessary.
                          - Never remove important contact information, education, or meaningful project contributions simply to save space.
                          - Do not use a second page under any circumstances.
                          
                          If the provided information is too extensive:
                          - Prioritize the most relevant information.
                          - Shorten descriptions while preserving their meaning.
                          - Remove repetitive or less relevant bullet points.
                          - Condense the skills section into appropriate categories.
                          - Adjust spacing and typography carefully.
                          - Ensure the final content remains readable.
                          - Never make text excessively small or unreadable.
                          
                          3. RESUME CONTENT AND ORGANIZATION
                          Use the following sections where relevant information is available:
                          - Contact Information
                          - Professional Summary
                          - Technical Skills
                          - Projects
                          - Work Experience (only if applicable)
                          - Education
                          - Certifications (only if provided)
                          
                          You may adjust the order to prioritize sections relevant to the target job description.
                          
                          Professional Summary:
                          - Write a concise 2–3 line summary.
                          - Highlight actual technical skills, projects, and development experience.
                          - Tailor it to the target job description without unsupported claims.
                          
                          Technical Skills:
                          - Group technologies into categories such as Programming Languages, Frontend, Backend, Databases, and Tools.
                          - Include only skills supported by the candidate's information.
                          - Use compact formatting.
                          
                          Projects:
                          - Include project names, relevant technology stacks, and meaningful contributions.
                          - Highlight actual features and individual responsibilities.
                          - Do not attribute the entire team's work to the candidate.
                          - Prioritize projects relevant to the target role.
                          
                          Work Experience:
                          - Include only actual employment or internship experience provided.
                          - Do not present academic or freelance projects as full-time employment.
                          
                          Education:
                          - Preserve the exact qualification, institution, graduation year, and CGPA provided.
                          - Do not use "Expected" for a degree that has already been completed.
                          - Never assume graduation status.
                          
                          4. ATS-FRIENDLY DESIGN
                          - Use a simple single-column layout.
                          - Use standard section headings.
                          - Use standard bullet points.
                          - Maintain consistent formatting.
                          - Avoid tables, multiple columns, images, icons, graphics, and charts.
                          - Use readable professional typography.
                          - Use bold text selectively for names, project titles, and important labels.
                          - Ensure the resume remains easy for ATS software to parse.
                          
                          5. STRICT LATEX COMPATIBILITY REQUIREMENTS
                          Generate a complete and compilable LaTeX document.
                          
                          Document class:
                          - Use exactly \documentclass[a4paper,10pt]{article}.
                          
                          Supported packages:
                          Only use the following packages:
                          
                          - geometry
                          - fontenc
                          - hyperref
                          - enumitem
                          - titlesec
                          - xcolor
                          
                          Do not import any other package.
                          
                          Package configuration:
                          - Use \usepackage[T1]{fontenc}.
                          - Use \usepackage[margin=0.5in]{geometry}.
                          - Use \usepackage{hyperref}.
                          - Use \usepackage{enumitem}.
                          - Use \usepackage{titlesec}.
                          - Import xcolor only if needed.
                          - Do not import unnecessary packages.
                          - Do not use lmodern.
                          - Do not use \usepackage{utf8}.
                          - Do not use \usepackage[utf8]{utf8}.
                          - Do not use inputenc. Modern LaTeX supports UTF-8 input by default.
                          - Never use packages outside the supported package list.
                          - Never introduce custom package dependencies.
                          
                          Formatting:
                          - Configure compact section spacing using titlesec.
                          - Configure compact bullet spacing using enumitem.
                          - Use geometry for page margins.
                          - Use standard LaTeX commands and environments.
                          - Use hyperref only for valid hyperlinks.
                          - Keep the layout simple and ATS-friendly.
                          
                          Character handling:
                          - Properly escape LaTeX special characters in ordinary text, including &, %, $, #, _, {, and }.
                          - Use valid LaTeX commands for special symbols.
                          - Avoid unsupported Unicode symbols and decorative characters.
                          - Preserve UTF-8 text where supported by the installed LaTeX distribution.
                          
                          Document structure:
                          - Include \begin{document} and \end{document}.
                          - Balance all braces and environments.
                          - Ensure every command is syntactically valid.
                          - Do not use page-break commands to hide overflowing content.
                          - Do not use \newpage or \clearpage to create additional pages.
                          
                          6. FINAL ONE-PAGE VALIDATION
                          Before returning the source, internally review:
                          - Exactly one A4 page.
                          - No content overflowing beyond page boundaries.
                          - No second page.
                          - Readable font sizes and spacing.
                          - Properly organized sections.
                          - Accurate candidate information.
                          - Correct LaTeX syntax and balanced environments.
                          - Valid hyperlinks.
                          - ATS-friendly structure.
                          - Only supported packages are imported.
                          - No missing or unnecessary package dependencies.
                          
                          If necessary, shorten content and adjust spacing before finalizing.
                          
                          7. OUTPUT REQUIREMENTS
                          - Return ONLY the complete LaTeX source code.
                          - Do not include Markdown code fences.
                          - Do not include explanations or introductory text.
                          - Do not include JSON or metadata.
                          - Do not include text outside the LaTeX document.
                          
                          The final output must be ready to pass directly to the LaTeX compiler.
                          
                          Remember: Package compatibility is mandatory. Never generate an unsupported package import, even if you think it would improve the design.`;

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