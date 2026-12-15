"use client";

import dynamic from "next/dynamic";

// PDF.js uses browser APIs at import time. Keep it off the server and homepage.
const Reader = dynamic<{ file: string }>(() => import("./Reader").catch(() => ({
  default: function Unavailable() {
    return <p role="alert">The viewer couldn’t load. Reload the page or use Download PDF above.</p>;
  },
})), { ssr: false, loading: () => <p role="status">Opening resume…</p> });

export function ResumeViewer({ file }: { file: string }) {
  return <Reader file={file}/>;
}
