import React from "react";
import { Link, useNavigate } from "react-router";
import InterviewReportBackground from "../components/InterviewReportBackground";
import NavBar from "../../auth/components/NavBar";
import { useInterview } from "../hooks/useInterview";
import { Code2, FileText, Sparkles, ArrowRight, FileCode2, LoaderCircle, CalendarDays } from "lucide-react";

const BuildResume = ()=> {

    const {loading, reports} = useInterview();
    const navigate = useNavigate();

    const handleBuildResume = (reportId) => {
        navigate(`/resume/${reportId}`);
    };
    return (
        <main className="build-resume-page min-h-screen w-full flex flex-col justify-center items-center bg-black relative overflow-x-hidden">
            <div className="background fixed inset-0 pointer-events-none">
                <InterviewReportBackground />
            </div>

            <NavBar />

            <section className="relative z-10 mx-auto flex w-full max-w-[1250px] flex-1 flex-col gap-6 px-5 pb-12 pt-32 sm:px-8 md:pt-36 lg:flex-row lg:items-stretch lg:px-10">
                <div className="flex w-full flex-col rounded-2xl border border-white/[0.08] bg-[#41414141] backdrop-blur-[5px] p-5 sm:p-7 lg:w-[38%] lg:p-6">
                    <div className="mb-5 flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 rounded-full bg-[#A52BF0]/10 px-3 py-1.5 text-xs font-medium text-[#D58AFF]">
                            <Code2 size={14} />
                            LaTeX based resume
                        </span>
                    </div>
                    <h1 className="text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
                        Build a LaTex based
                        <span className="block text-[#D552A3]">ATS Friendly Resume</span>
                        from Interview Report.
                    </h1>
                    <p className="mt-5 text-sm leading-6 text-[#B8B6C2]">
                        Select one of your saved interview reports.
                        HireFlow AI will use your job description,
                        self-description, and resume to generate
                        a LaTex code and compile it into a ATS Friendly resume PDF.
                    </p>
                    <div className="mt-7 overflow-hidden rounded-xl border border-white/[0.09] bg-[#101015] p-4">
                        <div className="mb-3 flex items-center justify-between gap-2 border-b border-white/[0.08] pb-3">
                            <div className="flex items-center gap-2">
                                <FileCode2 size={15} className="text-[#D58AFF]" />
                                <span className="font-mono text-xs text-[#C7C3D4]">resume.tex</span>
                            </div>
                            <span className="text-[10px] text-emerald-400">PDF Ready</span>
                        </div>
                        <div className="overflow-hidden font-mono text-[11px] leading-6 text-[#B78BEA]">
                            <p>{'\\section*{Skills}'}</p>
                            <p>{'\\textbf{Stack:} React, Node.js'}</p>
                            <p>{'\\section*{Experience}'}</p>
                            <p>{'\\resumeItem{Built web applications}'}</p>
                        </div>
                    </div>
                </div>

                <div className="flex min-w-0 w-full flex-col rounded-2xl border border-white/[0.08] bg-[#41414141] backdrop-blur-[5px] p-5 sm:p-7 lg:w-[62%] lg:p-6">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="text-xl font-semibold sm:text-2xl">Your Interview Reports</h2>
                            <p className="mt-1 text-xs text-[#A7A7A7] sm:text-sm">Choose a report to build your ATS friendly resume.</p>
                        </div>
                        <span className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-[#C7C3D4]">{reports?.length || 0} saved</span>
                    </div>
                    <div className="flex flex-col gap-4">
                        {loading ? (
                            <div className="flex min-h-[250px] flex-col items-center justify-center gap-3 text-[#A7A7A7]">
                                <LoaderCircle size={30} className="animate-spin text-[#D552A3]" />
                                <p className="text-sm">
                                    Loading your reports...
                                </p>
                            </div>
                        ) : reports?.length > 0 ? (
                            reports.map((report) => (
                                <div
                                    key={report._id}
                                    className="rounded-xl border border-[#B33CFF]/20 bg-[#500071] p-4 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(165,43,240,0.15)] sm:p-5"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="min-w-0 text-[1.2rem] font-semibold leading-5 text-white sm:text-[1.6rem]">{report.title || "Interview Report"}</h3>
                                        <FileText size={17} className="shrink-0 text-white/80"/>
                                    </div>
                                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] text-white/80 sm:text-xs">
                                        <span>{report.matchScore ?? 0}% Role Match</span>
                                        <span className="flex items-center gap-1">
                                            <CalendarDays size={12} />
                                            {report.createdAt
                                                ? new Date(report.createdAt).toLocaleDateString("en-IN", {
                                                    day: "2-digit",
                                                    month: "short",
                                                })
                                                : "Date unavailable"}
                                        </span>
                                    </div>

                                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                                        <span className="text-[10px] font-medium text-white/80 sm:text-xs">
                                            <Sparkles size={12} className="mr-1 inline" />
                                            Saved interview report
                                        </span>

                                        <button
                                            onClick={() => handleBuildResume(report._id)}
                                            className="group flex items-center gap-2 rounded-lg bg-[#e92e6d] px-4 py-2.5 text-[0.9rem] font-semibold text-white transition-all duration-200 hover:bg-[#e2034d] hover:shadow-[0_2px_15px_#e7618e]"
                                        >
                                            <FileText size={20} />
                                            Build Resume
                                            <ArrowRight size={20} className="transition-transform duration-200 group-hover:translate-x-1"/>
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="flex min-h-[300px] flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-5 text-center">
                                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#A52BF0]/10 text-[#D58AFF]">
                                    <FileText size={27} />
                                </div>

                                <h3 className="text-base font-semibold">No Interview Reports Yet</h3>

                                <p className="mt-2 max-w-sm text-xs leading-5 text-[#A7A7A7]">
                                    Generate an interview report first.
                                    Your saved reports will appear here
                                    so you can build tailored resumes.
                                </p>

                                <Link
                                    to="/interview-report"
                                    className="mt-5 flex items-center gap-2 rounded-full bg-[#A52BF0] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#B33CFF]"
                                >
                                    Generate Report
                                    <ArrowRight size={14} />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </main>
    )
}

export default BuildResume;