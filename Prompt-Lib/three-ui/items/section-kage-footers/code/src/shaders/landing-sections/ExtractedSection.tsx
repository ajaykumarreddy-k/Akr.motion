import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";

export type ExtractedSectionProps = {
  className?: string;
  style?: CSSProperties;
  /** Section-local CSS selectors mapped to replacement text. */
  content?: Readonly<Record<string, string>>;
  /** Section-local anchor selectors mapped to destination URLs. */
  links?: Readonly<Record<string, string>>;
};

/** Only the selected document mounts; its styles and scripts stay isolated. */
export function ExtractedSection({ template, label, className = "", style, content, links }: ExtractedSectionProps & { template: string; label: string }) {
  const host = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [visible, setVisible] = useState(true);
  const [documentVisible, setDocumentVisible] = useState(() => typeof document === "undefined" || !document.hidden);
  const configure = useCallback(() => {
    // Opaque sandbox origins require '*'; the receiver accepts only its parent.
    frame.current?.contentWindow?.postMessage({ type: "threeui:section-content", content, links }, "*");
  }, [content, links]);
  useEffect(configure, [configure, visible, documentVisible]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry?.isIntersecting ?? true), { rootMargin: "80px" });
    if (host.current) observer.observe(host.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    const update = () => setDocumentVisible(!document.hidden);
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);
  return <div ref={host} className={`threeui-background ${className}`} role="group" aria-label={label} style={{ position: "relative", width: "100%", height: "100%", minHeight: 320, overflow: "hidden", ...style }}>
    {visible && documentVisible && <iframe ref={frame} title={label} src={`/sections/${template}.html`} onLoad={configure} sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-downloads" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }} />}
  </div>;
}
