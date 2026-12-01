import React from "react";
import InterviewReportBackground from "../components/InterviewReportBackground";
import NavBar from "../../auth/components/NavBar";
import { useInterview } from "../hooks/useInterview";

const BuildResume = ()=> {

    const {loading, reports} = useInterview();
    
    return (
        <main className="build-resume-page min-h-screen w-full flex flex-col justify-center items-center bg-black relative overflow-x-hidden">
            <div className="background fixed inset-0 pointer-events-none">
                <InterviewReportBackground />
            </div>

            <NavBar />

            <div>
                {
                    reports && (
                        <span className="text-white">reports exists</span>
                    )
                }
            </div>
        </main>
    )
}

export default BuildResume;