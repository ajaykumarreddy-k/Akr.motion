import React, { useEffect, useMemo, useState } from 'react';
import { X, Copy, Check, Film } from 'lucide-react';

export function MediaCollectionModal({ item, onClose }) {
  const tabs = useMemo(() => {
    const list = [];
    if (item.recipeUrl) list.push({ key: 'recipe', label: 'Recipe (.md)', url: item.recipeUrl });
    if (item.styleUrl) list.push({ key: 'style', label: 'STYLE.md', url: item.styleUrl });
    if (item.demoUrl) list.push({ key: 'demo', label: 'DEMO.md', url: item.demoUrl });
    return list;
  }, [item]);

  const styles = item.styles || [];
  const [tabKey, setTabKey] = useState(tabs[0]?.key || '');
  const [selectedStyleIdx, setSelectedStyleIdx] = useState(0);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setSelectedStyleIdx(0);
    setTabKey(tabs[0]?.key || '');
  }, [item.id, tabs]);

  const activeTab = tabs.find((t) => t.key === tabKey) || tabs[0];
  const activeUrl = activeTab?.url || '';
  const activeStyle = styles[selectedStyleIdx];
  const activeVideoUrl = activeStyle?.videoUrl || item.videoUrl || '';
  const activePosterUrl = activeStyle?.thumbUrl || item.previewUrl || '';

  useEffect(() => {
    if (!activeUrl) {
      setContent('');
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(activeUrl)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.text();
      })
      .then((text) => {
        if (!cancelled) {
          setContent(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent('Failed to load markdown file.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const handleCopy = async () => {
    if (!content) return;
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="prompt-modal threeui-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title-group">
            <Film size={16} color="var(--color-content-secondary)" />
            <span style={{ fontWeight: 500, fontSize: 14 }}>{item.label}</span>
            <span className="meta-badge">{item.category}</span>
            {item.duration && <span className="meta-badge">{item.duration}</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="primary-btn" onClick={handleCopy} disabled={loading || !content}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied' : `Copy ${activeTab?.label || 'Markdown'}`}
            </button>
            <button className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="threeui-modal-top">
          {activeVideoUrl ? (
            <video
              key={activeVideoUrl}
              src={activeVideoUrl}
              poster={activePosterUrl}
              controls
              autoPlay
              loop
              muted
              playsInline
              className="threeui-modal-preview"
            />
          ) : (
            activePosterUrl && (
              <img
                src={activePosterUrl}
                alt={item.label}
                className="threeui-modal-preview"
              />
            )
          )}
          <div className="threeui-modal-meta">
            <p className="threeui-modal-desc">
              {item.demoTitle ? `${item.demoTitle} — ` : ''}
              {item.description}
            </p>

            {tabs.length > 0 && (
              <div className="threeui-tabs">
                {tabs.map((t) => (
                  <button
                    key={t.key}
                    className={`threeui-tab ${tabKey === t.key ? 'active' : ''}`}
                    onClick={() => setTabKey(t.key)}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}

            {styles.length > 1 && (
              <div className="threeui-file-pills">
                {styles.map((s, idx) => (
                  <button
                    key={s.key || idx}
                    className={`threeui-file-pill mono ${idx === selectedStyleIdx ? 'active' : ''}`}
                    onClick={() => setSelectedStyleIdx(idx)}
                  >
                    {s.label || s.key}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <pre className="prompt-content mono">{loading ? 'Loading...' : content}</pre>
      </div>
    </div>
  );
}
