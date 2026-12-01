import React from "react";
import { Link } from "react-router";
import NavBar from "../components/NavBar";
import InterviewReportBackground from "../../interview/components/InterviewReportBackground";

import { Sparkles, Code2, ArrowRight, CheckCircle2 } from "lucide-react";

const Home = () => {
    return (
        <main className="relative flex min-h-screen w-full flex-col items-center overflow-hidden bg-[#1B1B1B] text-white ">
            <div className="background pointer-events-none fixed inset-0 z-0">
                <InterviewReportBackground />
            </div>
            
            <NavBar />

            <div className="relative z-10 flex w-full max-w-[1200px] flex-col px-5 pb-16 pt-32 sm:px-8 md:pt-36 lg:px-10">
                <section className="flex flex-col items-center text-center border-1 border-white/[0.08] rounded-2xl bg-[#2b2b3b1a] backdrop-blur-[5px] p-5">
                    <h1 className="max-w-[850px] text-3xl leading-[1.15] font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-[54px]">
                        Turn your target role into an
                        <span className="block bg-gradient-to-r text-[#FF6082] bg-clip-text">
                            interview plan and LaTeX resume.
                        </span>
                    </h1>
                    <p className="mt-5 max-w-[570px] text-sm leading-6 text-[#b8b8c5] sm:text-base">
                        Feed HireFlow AI your job description, self-description,
                        and current resume. Get a role-specific interview report
                        or compile clean LaTeX source into an ATS-ready Resume.
                    </p>
                    <div className="mt-7 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row">
                        <Link
                            to="/interview-report"
                            className="group flex w-full items-center justify-center gap-2 rounded-full bg-[#A52BF0] px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(165,43,240,0.2)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#B33CFF] hover:shadow-[0_0_30px_rgba(165,43,240,0.4)] sm:w-auto"
                        >
                            <Sparkles size={17} />
                            Generate Interview Report
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                        <Link
                            to="/build-resume"
                            className="group flex w-full items-center justify-center gap-2 rounded-full border border-white/10 bg-[#17171D]/90 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#D552A3]/50 hover:bg-[#24202A] sm:w-auto"
                        >
                            <Code2 size={17} className="text-[#FF6082]" />
                            Build LaTeX Resume
                            <ArrowRight size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
                        </Link>
                    </div>
                </section>

                <section className="mt-14 sm:mt-16">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <h2 className="text-lg font-semibold tracking-tight sm:text-xl">
                            Two focused tools, one shared context
                        </h2>
                        <span className="font-mono text-[10px] tracking-wider text-[#FF6082]">
                            JD + Self Bio + Resume
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                        <div className="flex min-w-0 flex-col rounded-2xl border border-white/[0.08] bg-[#2b2b3b28] p-5 backdrop-blur-[5px] transition-all duration-300 hover:-translate-y-1 hover:border-[#A52BF0]/40 sm:p-6">
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#A52BF0]/20 bg-[#A52BF0]/10 text-[#C084FC]">
                                        <Sparkles size={23} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">
                                            Gen Report
                                        </h3>
                                        <p className="mt-0.5 text-[11px] font-medium text-[#D58AFF]">
                                            AI Interview Readiness
                                        </p>
                                    </div>
                                </div>
                                <span className="rounded-full bg-[#A52BF0]/15 px-3 py-1 text-[10px] font-semibold text-[#D8A4FF]">
                                    Skill & Q&A Map
                                </span>
                            </div>

                            <p className="mt-5 text-[13px] leading-5 text-[#C0BEC9]">
                                Cross-references your resume and self-description
                                against the target job description to surface
                                skill gaps, technical questions, and a day-by-day
                                prep plan.
                            </p>

                            <div className="mt-4 rounded-xl border border-white/[0.09] bg-[#101015] p-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2 font-mono text-[10px]">
                                    <span className="text-[#C7C3D4]">
                                        Full-Stack MERN · Fit Score
                                    </span>
                                    <span className="text-emerald-400">
                                        88% Match
                                    </span>
                                </div>
                                <div className="mt-3 grid grid-cols-3 gap-2">
                                    <div>
                                        <p className="text-[10px] text-[#88849B]">Technical Qs</p>
                                        <p className="mt-1 font-mono text-xs font-semibold text-white">12 tailored</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#88849B]">Skill Gaps</p>
                                        <p className="mt-1 font-mono text-xs font-semibold text-[#FFB65C]">3 flagged</p>
                                    </div>
                                    <div>
                                        <p className="text-[10px] text-[#88849B]">Prep Plan</p>
                                        <p className="mt-1 font-mono text-xs font-semibold text-white">7 days</p>
                                    </div>
                                </div>
                            </div>

                            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
                                <Link
                                    to="/interview-report"
                                    className="group flex items-center gap-2 rounded-full bg-[#A52BF0] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#B33CFF]"
                                >
                                    Open Gen Report
                                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                                <span className="font-mono text-[10px] text-[#be6ff0]">~15s analysis</span>
                            </div>
                        </div>

                        <div className="flex min-w-0 flex-col rounded-2xl border border-white/[0.08] bg-[#2b2b3b28] p-5 backdrop-blur-[5px] transition-all duration-300 hover:-translate-y-1 hover:border-[#D552A3]/40 sm:p-6">
                            <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#D552A3]/20 bg-[#D552A3]/10 text-[#FF6082]">
                                        <Code2 size={23} />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-semibold">Build Resume</h3>
                                        <p className="mt-0.5 text-[11px] font-medium text-[#FF82A0]">LaTeX Generator & PDF</p>
                                    </div>
                                </div>
                                <span className="rounded-full bg-[#D552A3]/15 px-3 py-1 text-[10px] font-semibold text-[#FF9BB2]">LaTeX → PDF</span>
                            </div>
                            <p className="mt-5 text-[13px] leading-5 text-[#C0BEC9]">
                                Generates clean, ATS-optimized LaTeX source code
                                tailored to your target job description and
                                self-description, then compiles it directly into
                                a downloadable PDF.
                            </p>
                            <div className="mt-4 overflow-hidden rounded-xl border border-white/[0.09] bg-[#101015] p-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.08] pb-2 font-mono text-[10px]">
                                    <span className="text-[#C7C3D4]">user_resume.tex</span>
                                    <span className="flex items-center gap-1 text-emerald-400">
                                        <CheckCircle2 size={11} />
                                        PDF Compiled
                                    </span>
                                </div>
                                <div className="mt-3 overflow-x-auto font-mono text-[10px] leading-[1.8] text-[#C084FC]">
                                    <p>{'\\section*{Experience}'}</p>
                                    <p>{'\\resumeItem{Built MERN APIs reducing latency 42\\%}'}</p>
                                    <p>{'\\resumeItem{Engineered LaTeX-to-PDF export pipeline}'}</p>
                                </div>
                            </div>

                            <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-8">
                                <Link
                                    to="/build-resume"
                                    className="group flex items-center gap-2 rounded-full bg-[#29262F] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#A52BF0]"
                                >
                                    Open Build Resume
                                    <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
                                </Link>
                                <span className="font-mono text-[10px] text-[#FF82A0]">.tex + .pdf</span>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
};

export default Home;