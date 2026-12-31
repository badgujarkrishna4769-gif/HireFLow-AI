const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const { spawn } = require("child_process");

const LATEX_IMAGE = "hireflow-latex";

async function compileLatex(latexCode) {
    let tempDir;

    try {
        if (!latexCode || typeof latexCode !== "string") {
            throw new Error("Invalid LaTeX source.");
        }

        // Create temporary compilation directory
        tempDir = await fs.mkdtemp(
            path.join(os.tmpdir(), "hireflow-latex-")
        );

        // Write LaTeX source
        await fs.writeFile(
            path.join(tempDir, "main.tex"),
            latexCode,
            "utf8"
        );

        // Run Docker compiler
        await new Promise((resolve, reject) => {
            const docker = spawn("docker", [
                "run",
                "--rm",
                "--network=none",
                "--memory=1g",
                "--cpus=1",
                "--mount",
                `type=bind,source=${tempDir},target=/src`,
                "--workdir",
                "/src",
                LATEX_IMAGE,
                "latexmk",
                "-pdf",
                "-interaction=nonstopmode",
                "-halt-on-error",
                "main.tex"
            ]);

            let output = "";
            let errorOutput = "";

            docker.stdout.on("data", (data) => {
                output += data.toString();
            });

            docker.stderr.on("data", (data) => {
                errorOutput += data.toString();
            });

            const timeout = setTimeout(() => {
                docker.kill();
                reject(new Error("LaTeX compilation timed out."));
            }, 180000);

            docker.on("error", (error) => {
                clearTimeout(timeout);
                reject(error);
            });

            docker.on("close", (code) => {
                clearTimeout(timeout);

                if (code !== 0) {
                    return reject(
                        new Error(errorOutput || output || "Compilation failed.")
                    );
                }

                resolve();
            });
        });

        // Read generated PDF
        const pdfPath = path.join(tempDir, "main.pdf");
        const pdfBuffer = await fs.readFile(pdfPath);

        // Verify PDF output
        if (!pdfBuffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) {
            throw new Error("Generated PDF is invalid.");
        }

        return pdfBuffer;

    } catch (error) {
        console.error("LaTeX compilation error:", error.message);
        throw error;

    } finally {
        // Remove temporary files and directory
        if (tempDir) {
            await fs.rm(tempDir, {
                recursive: true,
                force: true
            });
        }
    }
}

module.exports = { compileLatex };
