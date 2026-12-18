import { useLayoutEffect, useRef, useState } from "react";
import { Download, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Credential } from "../../constants/experience";
import { IconButton } from "./Button";
import "./credential-viewer.css";

interface ViewerProps {
  organization: string;
  credential: Credential;
  onDismiss: () => void;
}

export default function CredentialViewer({ organization, credential, onDismiss }: ViewerProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const [expanded, setExpanded] = useState(false);
  const [failed, setFailed] = useState(navigator.pdfViewerEnabled === false);
  const title = organization + " — " + credential.kind;
  const Zoom = expanded ? ZoomOut : ZoomIn;

  useLayoutEffect(() => {
    const dialog = ref.current!;
    const trigger = document.activeElement;
    dialog.showModal();
    dialog.querySelector("button")?.focus();
    return () => {
      dialog.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="credential-name"
      className="credential-dialog" onCancel={event => { event.preventDefault(); onDismiss(); }}>
      <header>
        <h2 className="type-card" id="credential-name">{title}</h2>
        <IconButton aria-label="Close credential" onClick={onDismiss}><X aria-hidden="true" size={20} /></IconButton>
      </header>
      {failed ? (
        <p role="alert" className="credential-error">Preview unavailable. Open or download the original PDF below.</p>
      ) : (
        <div className="credential-sheet" data-expanded={expanded} tabIndex={0}
          role="region" aria-label="Credential preview">
          <object type="application/pdf" title={title} data={credential.pdf + "#toolbar=0&view=Fit"}
            style={{ aspectRatio: credential.aspectRatio }} onErrorCapture={() => setFailed(true)}>
            <p className="credential-error">Open the PDF below to view this credential.</p>
          </object>
        </div>
      )}
      <footer>
        <a className="inline-action" aria-label="Open PDF in new tab" href={credential.pdf} target="_blank"
          rel="noopener noreferrer">Open PDF</a>
        {!failed && <IconButton variant="secondary" aria-label={expanded ? "Fit to window" : "Zoom in"}
          onClick={() => setExpanded(value => !value)}><Zoom size={19} aria-hidden="true" /></IconButton>}
        <a href={credential.pdf} download className="btn btn-primary"><Download size={17} aria-hidden="true" />Download PDF</a>
      </footer>
    </dialog>
  );
}
