import { Arrow } from "./Marks";

export function ResumeLinks({ href }: { href: string }) {
  return <div className="resume-links">
    <a className="ink-link" href="/resume" target="_blank" rel="noopener noreferrer"
      aria-label="View resume (opens in a new tab)">
      View resume <Arrow/>
    </a>
    <ResumeDownload href={href}/>
  </div>;
}

export function ResumeDownload({ href }: { href: string }) {
  return <a className="ink-link" href={href} download="Mohd-Sajid-Jafri-Resume.pdf">
      Download PDF
      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"
        fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>
      </svg>
    </a>;
}
