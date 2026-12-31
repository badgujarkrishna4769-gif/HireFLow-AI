import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { FileText, Download, RefreshCw, Sparkles, ArrowLeft, LoaderCircle, AlertCircle } from "lucide-react";

import NavBar from "../../auth/components/NavBar";
import InterviewReportBackground from "../../interview/components/InterviewReportBackground";

import {
    generateResume,
    compileOldResume,
    getResumeStatus
} from "../services/resume.api";

const Resume = () => {

    const { reportId } = useParams();
    const navigate = useNavigate();

    const [loading, setLoading] = useState("");
    const [hasResume, setHasResume] = useState(false);
    const [pdfUrl, setPdfUrl] = useState(null);
    const [error, setError] = useState("");

    // Check whether a saved resume exists
    useEffect(() => {
        const checkResume = async () => {
            try {
                const response = await getResumeStatus(reportId);
                setHasResume(response.hasResume);
            } catch (error) {
                console.error("Error checking resume status:", error);
                setError("Unable to check your resume status.");
            }
        };

        checkResume();
    }, [reportId]);

    // Clean up old PDF URLs
    useEffect(() => {
        return () => {
            if (pdfUrl) {
                URL.revokeObjectURL(pdfUrl);
            }
        };
    }, [pdfUrl]);

    // Generate a new PDF or compile the saved one
    const handleResumeAction = async (action) => {
        try {
            setLoading(action);
            setError("");

            const pdfBlob = action === "generate"
                ? await generateResume(reportId)
                : await compileOldResume(reportId);

            // Convert PDF Blob into a browser-readable URL
            const newPdfUrl = URL.createObjectURL(pdfBlob);

            setPdfUrl(newPdfUrl);

            if (action === "generate") {
                setHasResume(true);
            }

        } catch (error) {
            console.error("Resume error:", error);

            let message = "Something went wrong while processing your resume.";

            // Backend errors are JSON, but Axios receives them as Blob
            if (error.response?.data instanceof Blob) {
                try {
                    const errorData = JSON.parse(
                        await error.response.data.text()
                    );

                    message = errorData.message || message;
                } catch {
                    // Keep the default error message
                }
            } else if (error.response?.data?.message) {
                message = error.response.data.message;
            }

            setError(message);

        } finally {
            setLoading("");
        }
    };

    const handleDownload = () => {
        if (!pdfUrl) return;

        const link = document.createElement("a");
        link.href = pdfUrl;
        link.download = `resume-${reportId}.pdf`;
        link.click();
    };

    return (
        <main className="min-h-screen w-full bg-black text-white relative overflow-x-hidden">

            <div className="fixed inset-0 pointer-events-none">
                <InterviewReportBackground />
            </div>

            <NavBar />

            <section className="relative z-10 mx-auto max-w-[1300px] px-5 pt-32 pb-12 sm:px-8">

                {/* Header */}
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">

                    <div>
                        <button
                            onClick={() => navigate("/build-resume")}
                            className="mb-4 flex items-center gap-2 text-sm text-gray-400 hover:text-white"
                        >
                            <ArrowLeft size={16} />
                            Back to Interview Reports
                        </button>

                        <h1 className="text-3xl font-bold sm:text-4xl">
                            Resume <span className="text-[#D552A3]">Preview</span>
                        </h1>

                        <p className="mt-2 text-sm text-gray-400">
                            Generate, compile and preview your ATS-friendly resume.
                        </p>
                    </div>

                    {pdfUrl && (
                        <button
                            onClick={handleDownload}
                            className="flex items-center gap-2 rounded-lg bg-[#A52BF0] px-5 py-3 text-sm font-semibold hover:bg-[#8e20d3]"
                        >
                            <Download size={17} />
                            Download PDF
                        </button>
                    )}

                </div>

                {/* Resume Actions */}
                <div className="mb-6 flex flex-wrap gap-3">

                    <button
                        onClick={() => handleResumeAction("generate")}
                        disabled={!!loading}
                        className="flex items-center gap-2 rounded-lg bg-[#e92e6d] px-5 py-3 text-sm font-semibold transition hover:bg-[#e2034d] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        {loading === "generate" ? (
                            <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                            <Sparkles size={17} />
                        )}

                        {loading === "generate" ? "Generating Resume..." : "Generate New Resume"}
                    </button>

                    <button
                        onClick={() => handleResumeAction("compile")}
                        disabled={!!loading || !hasResume}
                        className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-5 py-3 text-sm font-semibold transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        {loading === "compile" ? (
                            <LoaderCircle size={17} className="animate-spin" />
                        ) : (
                            <RefreshCw size={17} />
                        )}

                        {loading === "compile" ? "Compiling Resume..." : "Compile Old Resume"}
                    </button>

                </div>

                {/* Error Message */}
                {error && (
                    <div className="mb-5 flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300">
                        <AlertCircle size={18} />
                        {error}
                    </div>
                )}

                {/* PDF Preview */}
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#15121c]">

                    <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                        <div className="flex items-center gap-2">
                            <FileText size={17} className="text-[#D58AFF]" />
                            <span className="text-sm font-medium">
                                Resume Preview
                            </span>
                        </div>

                        <span className="text-xs text-gray-500">
                            PDF Viewer
                        </span>
                    </div>

                    {pdfUrl ? (
                        <iframe
                            src={pdfUrl}
                            title="Resume PDF Preview"
                            className="h-[850px] w-full bg-white"
                        />
                    ) : (
                        <div className="flex min-h-[500px] flex-col items-center justify-center px-5 text-center">

                            {loading ? (
                                <>
                                    <LoaderCircle
                                        size={35}
                                        className="animate-spin text-[#D552A3]"
                                    />
                                    <p className="mt-4 text-sm text-gray-300">
                                        {loading === "generate"
                                            ? "Generating and compiling your resume..."
                                            : "Compiling your saved resume..."}
                                    </p>
                                </>
                            ) : (
                                <>
                                    <FileText
                                        size={45}
                                        className="text-[#D58AFF]"
                                    />

                                    <h2 className="mt-5 text-lg font-semibold">
                                        Your resume preview will appear here
                                    </h2>

                                    <p className="mt-2 max-w-md text-sm text-gray-400">
                                        Generate a new resume or compile your
                                        previously saved resume to view its PDF.
                                    </p>
                                </>
                            )}

                        </div>
                    )}

                </div>

            </section>
        </main>
    );
};

export default Resume;