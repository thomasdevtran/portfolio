import { useEffect } from "react";
import { siteContent } from "../siteContent";
import "../styles/ResumePage.css";

/** The résumé PDF embedded in the site, with open and download options. */
export default function ResumePage() {
  const { href, filename } = siteContent.resume;
  useEffect(() => {
    document.title = "Résumé — Thomas Tran";
  }, []);
  return (
    <article className="resume-page">
      <header className="resume-toolbar">
        <div>
          <p className="eyebrow">Thomas Tran · Software engineer</p>
          <h1>Résumé</h1>
        </div>
        <div className="resume-actions">
          <a
            className="text-link"
            href={href}
            target="_blank"
            rel="noreferrer"
          >
            Open PDF <span aria-hidden="true">↗</span>
          </a>
          <a className="button-primary" href={href} download={filename}>
            Download <span aria-hidden="true">↓</span>
          </a>
        </div>
      </header>
      {/* Browsers without an inline PDF viewer (most phones) show the fallback. */}
      <object
        className="resume-frame"
        data={`${href}#view=FitH&navpanes=0`}
        type="application/pdf"
        aria-label="Thomas Tran’s résumé (PDF)"
      >
        <div className="resume-fallback">
          <p>This browser can’t show the PDF inside the page.</p>
          <a className="button-primary" href={href}>
            Open the résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
      </object>
    </article>
  );
}
