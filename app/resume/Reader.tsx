"use client";

import { useEffect, useRef, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

export default function Reader({ file }: { file: string }) {
  const frame = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [pages, setPages] = useState(0);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const resize = () => setWidth(node.clientWidth);
    resize();
    if (!window.ResizeObserver) {
      window.addEventListener("resize",resize);
      return () => window.removeEventListener("resize",resize);
    }
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (failed) return <p role="alert">The resume couldn’t be displayed. Reload the page or use Download PDF above.</p>;

  const pageWidth = Math.round(width * zoom / 100);
  return <>
    <div className="resume-zoom" role="group" aria-label="Resume zoom">
      <button type="button" aria-label="Zoom out" disabled={zoom <= 100}
        onClick={() => setZoom(z => Math.max(100, z - 25))}>−</button>
      <output aria-live="polite">{zoom}%</output>
      <button type="button" aria-label="Zoom in" disabled={zoom >= 250}
        onClick={() => setZoom(z => Math.min(250, z + 25))}>+</button>
      <button type="button" disabled={zoom === 100} onClick={() => setZoom(100)}>Fit width</button>
    </div>
    <div className="resume-frame" ref={frame} role="region" aria-label={zoom > 100 ? "Resume pages, scroll horizontally to pan" : "Resume pages"}
      tabIndex={zoom > 100 ? 0 : undefined}>
      <Document file={file} loading={<p role="status">Opening resume…</p>}
        externalLinkTarget="_blank" externalLinkRel="noopener noreferrer"
        onLoadSuccess={({ numPages }) => setPages(numPages)}
        onLoadError={() => setFailed(true)}
        onSourceError={() => setFailed(true)}>
        {pageWidth > 0 && Array.from({length: pages}, (_, i) =>
          <div className="resume-sheet" key={i} style={{width:pageWidth}}>
            <Page pageNumber={i+1} width={pageWidth}
              devicePixelRatio={Math.min(window.devicePixelRatio || 1, 2, 3000 / pageWidth)}
              onLoadError={() => setFailed(true)} onRenderError={() => setFailed(true)}
              loading={<p role="status">Loading page {i+1}…</p>}/>
          </div>
        )}
      </Document>
    </div>
  </>;
}
