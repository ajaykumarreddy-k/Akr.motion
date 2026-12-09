import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Film } from 'lucide-react';

const PAGE_SIZE = 24;

export function MediaCollectionGallery({
  id,
  title,
  catalogUrl,
  totalCount,
  query,
  initialItemId,
  extraDocs = [],
  onBack,
  onSelectItem,
  onOpenDoc,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [hoveredId, setHoveredId] = useState(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (!catalogUrl) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError('');
    fetch(catalogUrl)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (cancelled) return;
        setItems(Array.isArray(data) ? data : []);
        setLoading(false);
        if (initialItemId && Array.isArray(data)) {
          const match = data.find((t) => t.id === initialItemId);
          if (match) onSelectItem(match);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(`Failed to load ${title} catalog.`);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [catalogUrl, initialItemId, title]);

  const categories = useMemo(() => {
    const cats = Array.from(new Set(items.map((t) => t.category))).sort();
    return ['All', ...cats];
  }, [items]);

  const filtered = useMemo(() => {
    const q = (query || '').trim().toLowerCase();
    return items.filter((t) => {
      if (category !== 'All' && t.category !== category) return false;
      if (!q) return true;
      return (
        (t.label || '').toLowerCase().includes(q) ||
        (t.id || '').toLowerCase().includes(q) ||
        (t.category || '').toLowerCase().includes(q) ||
        (t.description || '').toLowerCase().includes(q) ||
        (t.demoTitle || '').toLowerCase().includes(q)
      );
    });
  }, [items, category, query]);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [category, query]);

  useEffect(() => {
    const el = sentinelRef.current;
    if (!el || visibleCount >= filtered.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length));
        }
      },
      { rootMargin: '240px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [visibleCount, filtered.length]);

  const visibleItems = useMemo(
    () => filtered.slice(0, visibleCount),
    [filtered, visibleCount]
  );

  return (
    <div className="stack-12">
      <div id={id} className="catalog-section">
        <div className="threeui-header-row">
          <div className="threeui-header-left">
            <button className="threeui-text-btn" onClick={onBack}>
              <ArrowLeft size={14} strokeWidth={1.6} />
              <span>Back</span>
            </button>
            <span className="threeui-header-sep" aria-hidden="true">/</span>
            <span className="threeui-header-title">
              {title} ({loading ? totalCount : filtered.length})
            </span>
          </div>

          {extraDocs.length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              {extraDocs.map((doc) => (
                <button
                  key={doc.id}
                  className="threeui-text-btn"
                  onClick={() => onOpenDoc(doc)}
                >
                  {doc.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="threeui-filter-bar">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`threeui-filter-pill ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading && <div className="empty-state">Loading {title}...</div>}
        {!loading && error && <div className="empty-state">{error}</div>}
        {!loading && !error && (
          <div className="threeui-grid">
            {visibleItems.map((item) => {
              const isHovered = hoveredId === item.id && Boolean(item.videoUrl);
              return (
                <button
                  key={item.id}
                  className="threeui-card"
                  onClick={() => onSelectItem(item)}
                  onMouseEnter={() => setHoveredId(item.id)}
                  onMouseLeave={() => setHoveredId((cur) => (cur === item.id ? null : cur))}
                >
                  <div className="threeui-thumb-wrap">
                    {isHovered ? (
                      <video
                        src={item.videoUrl}
                        poster={item.previewUrl}
                        autoPlay
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        className="threeui-thumb"
                      />
                    ) : item.previewUrl ? (
                      <img
                        src={item.previewUrl}
                        alt={item.label}
                        loading="lazy"
                        decoding="async"
                        className="threeui-thumb"
                      />
                    ) : (
                      <Film size={22} color="var(--color-content-muted)" />
                    )}
                  </div>
                  <div className="threeui-card-body">
                    <div className="threeui-card-top">
                      <span className="threeui-card-title">{item.label}</span>
                      <span className="threeui-card-cat">{item.category}</span>
                    </div>
                    <p className="threeui-card-desc">
                      {item.demoTitle ? `${item.demoTitle}${item.duration ? ` · ${item.duration}` : ''} — ` : ''}
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {visibleCount < filtered.length && (
          <div ref={sentinelRef} style={{ display: 'flex', justifyContent: 'center', padding: '16px 0' }}>
            <button
              className="threeui-text-btn"
              onClick={() => setVisibleCount((c) => Math.min(c + PAGE_SIZE, filtered.length))}
            >
              Load more ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="empty-state">No matching items in {title}.</div>
        )}
      </div>
    </div>
  );
}
