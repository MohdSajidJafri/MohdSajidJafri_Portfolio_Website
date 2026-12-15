import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { notFound } from "next/navigation";
import { ResumeDownload } from "@/components/ResumeLinks";
import { profile } from "@/content/profile";
import { ResumeViewer } from "./ResumeViewer";
import "./resume.css";

export const metadata = {
  title: "Resume — " + profile.name,
  robots: { index: false },
};

export default async function ResumePage() {
  if (!profile.resume) notFound();
  // React-PDF decodes a data URI in memory, avoiding a second browser
  // request to the .pdf URL that download handlers can intercept.
  const pdf = await readFile(join(process.cwd(), "public", profile.resume), "base64");
  return <main id="main" className="resume-page wrap">
    <header>
      <h1>Resume</h1>
      <ResumeDownload href={profile.resume}/>
    </header>
    <ResumeViewer file={`data:application/pdf;base64,${pdf}`}/>
    <noscript>Enable JavaScript to read the resume here, or use Download PDF above.</noscript>
  </main>;
}
