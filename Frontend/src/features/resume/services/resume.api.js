import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000",
    withCredentials: true
});

/**
 * Generate a new resume using Gemini and compile it.
 */
export const generateResume = async (interviewId) => {
    const response = await api.post(
        `/api/resume/generate/${interviewId}`,
        {},
        { responseType: "blob" }
    );

    return response.data;
};

/**
 * Compile the previously saved LaTeX resume.
 */
export const compileOldResume = async (interviewId) => {
    const response = await api.post(
        `/api/resume/compile-old/${interviewId}`,
        {},
        { responseType: "blob" }
    );

    return response.data;
};

/**
 * Check whether a previously generated resume exists.
 */
export const getResumeStatus = async (interviewId) => {
    const response = await api.get(`/api/resume/${interviewId}`);

    return response.data;
};