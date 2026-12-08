import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Box } from 'lucide-react';

const PAGE_SIZE = 24;

export function ThreeUIGallery({
  catalogUrl,
  skillUrl,
  totalCount,
  query,
  initialItemId,
  onBack,
  onSelectItem,
  onOpenSkill,
}) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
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
          setError('Failed to load ThreeUI catalog.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [catalogUrl, initialItemId]);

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
        t.label.toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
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
      <div id="three-ui" className="catalog-section">
        <div className="threeui-header-row">
          <div className="threeui-header-left">
            <button className="threeui-text-btn" onClick={onBack}>
              <ArrowLeft size={14} strokeWidth={1.6} />
              <span>Back</span>
            </button>
            <span className="threeui-header-sep" aria-hidden="true">/</span>
            <span className="threeui-header-title">
              ThreeUI ({loading ? totalCount : filtered.length})
            </span>
          </div>

          {skillUrl && (
            <button
              className="threeui-text-btn"
              onClick={() =>
                onOpenSkill({
                  id: 'reuse-skill-akrmade',
                  relativePath: 'three-ui/reuse-skill-akrmade/SKILL.md',
                  category: 'one-pin skill',
                  contentUrl: skillUrl,
                })
              }
            >
              <Box size={14} strokeWidth={1.6} />
              <span>reuse-skill-akrmade</span>
            </button>
          )}
        </div>

        {loading && (
          <p style={{ padding: '24px 0', color: 'var(--color-content-secondary)', fontSize: 13 }}>
            Loading ThreeUI components...
          </p>
        )}

        {error && (
          <p style={{ padding: '24px 0', color: 'var(--color-content-secondary)', fontSize: 13 }}>
            {error}
          </p>
        )}

        {!loading && !error && (
          <>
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

            <div className="threeui-grid">
              {visibleItems.map((item) => (
                <button
                  key={item.id}
                  className="threeui-card"
                  onClick={() => onSelectItem(item)}
                >
                  <div className="threeui-thumb-wrap">
                    {item.previewUrl && (
                      <img
                        src={item.previewUrl}
                        alt={item.label}
                        loading="lazy"
                        decoding="async"
                        className="threeui-thumb"
                      />
                    )}
                  </div>
                  <div className="threeui-card-body">
                    <div className="threeui-card-top">
                      <span className="threeui-card-title">{item.label}</span>
                      <span className="threeui-card-cat">{item.category}</span>
                    </div>
                    <p className="threeui-card-desc">{item.description}</p>
                  </div>
                </button>
              ))}
            </div>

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
          </>
        )}
      </div>
    </div>
  );
}
