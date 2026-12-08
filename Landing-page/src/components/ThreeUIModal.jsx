import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Box } from 'lucide-react';

export function ThreeUIModal({ item, onClose }) {
  const [tab, setTab] = useState('skill');
  const [selectedFileIdx, setSelectedFileIdx] = useState(0);
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const files = item.files || [];
  const activeUrl =
    tab === 'skill'
      ? item.skillUrl
      : tab === 'usage'
      ? item.usageUrl
      : files[selectedFileIdx]?.url || '';

  useEffect(() => {
    setSelectedFileIdx(0);
    setTab('skill');
  }, [item.id]);

  useEffect(() => {
    if (!activeUrl) {
      setContent('');
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetch(activeUrl)
      .then((r) => r.text())
      .then((text) => {
        if (!cancelled) {
          setContent(text);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setContent('Failed to load file.');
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
            <Box size={16} color="var(--color-content-secondary)" />
            <span style={{ fontWeight: 500, fontSize: 14 }}>{item.label}</span>
            <span className="meta-badge">{item.category}</span>
            {item.runtime && <span className="meta-badge">{item.runtime}</span>}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button className="primary-btn" onClick={handleCopy} disabled={loading || !content}>
              {copied ? <Check size={13} /> : <Copy size={13} />}
              {copied ? 'Copied' : `Copy ${tab === 'skill' ? 'SKILL.md' : tab === 'usage' ? 'Usage' : 'Code'}`}
            </button>
            <button className="icon-btn" onClick={onClose} aria-label="Close">
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="threeui-modal-top">
          {item.previewUrl && (
            <img
              src={item.previewUrl}
              alt={item.label}
              className="threeui-modal-preview"
            />
          )}
          <div className="threeui-modal-meta">
            <p className="threeui-modal-desc">{item.description}</p>
            <div className="threeui-tabs">
              <button
                className={`threeui-tab ${tab === 'skill' ? 'active' : ''}`}
                onClick={() => setTab('skill')}
              >
                SKILL.md
              </button>
              <button
                className={`threeui-tab ${tab === 'usage' ? 'active' : ''}`}
                onClick={() => setTab('usage')}
              >
                Usage
              </button>
              <button
                className={`threeui-tab ${tab === 'code' ? 'active' : ''}`}
                onClick={() => setTab('code')}
              >
                Code ({files.length})
              </button>
            </div>
            {tab === 'code' && files.length > 1 && (
              <div className="threeui-file-pills">
                {files.map((f, idx) => (
                  <button
                    key={f.path}
                    className={`threeui-file-pill mono ${idx === selectedFileIdx ? 'active' : ''}`}
                    onClick={() => setSelectedFileIdx(idx)}
                  >
                    {f.path.split('/').pop()}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <pre className="prompt-content mono">
          {loading ? 'Loading...' : content}
        </pre>
      </div>
    </div>
  );
}
