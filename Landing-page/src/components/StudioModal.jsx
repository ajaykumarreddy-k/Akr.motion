import React, { useEffect, useRef, useState } from 'react';
import { X, Download, Play, Sparkles, ExternalLink } from 'lucide-react';

const STUDIO_FONTS = ['Default', 'Google Sans', 'Inter', 'Space Grotesk', 'Bebas Neue', 'Playfair Display', 'JetBrains Mono', 'Montserrat', 'Oswald'];

export function StudioModal({ item, onClose }) {
  const hasOutputs = item.outputs && item.outputs.length > 0;
  const defaultTab = hasOutputs ? 'output' : 'studio';
  const [tab, setTab] = useState(defaultTab);
  const [readme, setReadme] = useState(item.readme || '');
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [studioFont, setStudioFont] = useState('Default');
  const [customFonts, setCustomFonts] = useState([]);
  const iframeRef = useRef(null);

  const applyStudioFont = (fontName) => {
    setStudioFont(fontName);
    const doc = iframeRef.current?.contentDocument;
    if (!doc || fontName === 'Default') return;
    if (!fontName.startsWith('Custom_')) {
      const id = 'modal-gfont-' + fontName.replace(/[^a-z0-9]/gi, '-').toLowerCase();
      if (!doc.getElementById(id)) {
        const link = doc.createElement('link');
        link.id = id;
        link.rel = 'stylesheet';
        link.href = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(fontName)}:wght@400;500;600;700&display=swap`;
        doc.head.appendChild(link);
      }
    }
    const rootStyle = doc.documentElement.style;
    rootStyle.setProperty('--ty-font', `'${fontName}', sans-serif`);
    rootStyle.setProperty('--st-font', `'${fontName}', sans-serif`);
    doc.body.style.fontFamily = `'${fontName}', sans-serif`;
    const innerSel = doc.getElementById('font-select');
    if (innerSel) {
      if (!Array.from(innerSel.options).some((o) => o.value === fontName)) {
        const opt = doc.createElement('option');
        opt.value = fontName;
        opt.textContent = fontName;
        innerSel.appendChild(opt);
      }
      innerSel.value = fontName;
      innerSel.dispatchEvent(new Event('change'));
    }
  };

  const handleFontUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buf = await file.arrayBuffer();
    const family = `Custom_${file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now().toString(36)}`;
    const face = new FontFace(family, buf);
    await face.load();
    document.fonts.add(face);
    const doc = iframeRef.current?.contentDocument;
    if (doc) {
      const innerFace = new FontFace(family, buf.slice(0));
      await innerFace.load();
      doc.fonts.add(innerFace);
    }
    setCustomFonts((prev) => [...prev, { value: family, label: file.name }]);
    applyStudioFont(family);
    e.target.value = '';
  };

  // Lazy-fetch README only when the user opens the README tab
  useEffect(() => {
    if (tab !== 'readme' || readme || !item.readmeUrl) return;
    let cancelled = false;
    setReadmeLoading(true);
    fetch(item.readmeUrl)
      .then((r) => r.text())
      .then((text) => {
        if (!cancelled) {
          setReadme(text);
          setReadmeLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setReadme('Failed to load README.md.');
          setReadmeLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [tab, readme, item.readmeUrl]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="studio-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <span style={{ fontWeight: 500, fontSize: 14 }}>{item.folderName}</span>
            <span className="meta-badge">
              {item.clientRenderSupported ? 'Client WebGL2 Render' : 'Local CLI + /output Preview'}
            </span>
          </div>

          <div className="modal-tabs">
            <button
              className={`tab-btn ${tab === 'output' ? 'active' : ''}`}
              onClick={() => setTab('output')}
            >
              /output Preview {hasOutputs ? `(${item.outputs.length})` : ''}
            </button>
            <button
              className={`tab-btn ${tab === 'studio' ? 'active' : ''}`}
              onClick={() => setTab('studio')}
            >
              Live Studio
            </button>
            <button
              className={`tab-btn ${tab === 'readme' ? 'active' : ''}`}
              onClick={() => setTab('readme')}
            >
              README
            </button>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {tab === 'studio' && item.entryUrl && (
              <>
                <select
                  value={studioFont}
                  onChange={(e) => applyStudioFont(e.target.value)}
                  title="Change Studio Font"
                  className="secondary-btn"
                  style={{ padding: '4px 8px', fontSize: 12 }}
                >
                  {STUDIO_FONTS.map((f) => (
                    <option key={f} value={f}>Font: {f}</option>
                  ))}
                  {customFonts.map((cf) => (
                    <option key={cf.value} value={cf.value}>Custom: {cf.label}</option>
                  ))}
                </select>
                <label
                  className="secondary-btn"
                  style={{ padding: '4px 8px', fontSize: 12, cursor: 'pointer' }}
                  title="Upload custom .ttf, .otf, .woff, or .woff2 font"
                >
                  Upload Font
                  <input
                    type="file"
                    accept=".ttf,.otf,.woff,.woff2"
                    style={{ display: 'none' }}
                    onChange={handleFontUpload}
                  />
                </label>
              </>
            )}
            {item.entryUrl && (
              <a
                href={item.entryUrl}
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
                title="Open studio in new tab"
              >
                <ExternalLink size={13} />
                Full Tab
              </a>
            )}
            <button className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={16} />
            </button>
          </div>
        </div>

        {tab === 'studio' && (
          <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
            {item.entryUrl ? (
              <iframe
                ref={iframeRef}
                src={item.entryUrl}
                title={item.title}
                className="studio-iframe"
                loading="lazy"
                allow="autoplay; clipboard-write"
              />
            ) : (
              <div className="output-stage">
                <p style={{ color: 'var(--color-content-secondary)' }}>
                  No studio entry HTML found for {item.folderName}.
                </p>
              </div>
            )}
          </div>
        )}

        {tab === 'output' && (
          <div className="output-stage">
            {hasOutputs ? (
              item.outputs.map((out) => (
                <div
                  key={out.url}
                  style={{
                    width: '100%',
                    maxWidth: 880,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    alignItems: 'center',
                  }}
                >
                  {out.type === 'video' ? (
                    <video
                      src={out.url}
                      controls
                      preload="none"
                      playsInline
                      className="output-video"
                    />
                  ) : (
                    <img src={out.url} alt={out.name} className="output-video" style={{ objectFit: 'contain' }} />
                  )}
                  <div
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0 4px',
                    }}
                  >
                    <span className="mono" style={{ fontSize: 12, color: 'var(--color-content-secondary)' }}>
                      /output/{out.name} · {(out.sizeBytes / (1024 * 1024)).toFixed(2)} MB
                    </span>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {item.clientRenderSupported && (
                        <button className="secondary-btn" onClick={() => setTab('studio')}>
                          <Sparkles size={13} />
                          Customize &amp; Render
                        </button>
                      )}
                      <a href={out.url} download={out.name} className="primary-btn">
                        <Download size={13} />
                        Download
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div
                style={{
                  maxWidth: 460,
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    background: 'var(--color-surface-default)',
                    border: '1px solid var(--color-line-default)',
                    display: 'grid',
                    placeItems: 'center',
                    color: 'var(--color-content-secondary)',
                  }}
                >
                  <Play size={20} />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 500 }}>No pre-rendered file in /output yet</h3>
                <p style={{ fontSize: 13, color: 'var(--color-content-secondary)' }}>
                  Click below to load the Live Studio on demand and render an MP4 directly on your device.
                </p>
                <button className="primary-btn" onClick={() => setTab('studio')}>
                  <Sparkles size={14} />
                  Open Live Studio
                </button>
              </div>
            )}
          </div>
        )}

        {tab === 'readme' && (
          <div className="prompt-content mono" style={{ flex: 1 }}>
            {readmeLoading ? 'Loading README.md...' : readme || 'No README.md found for this recration.'}
          </div>
        )}
      </div>
    </div>
  );
}
