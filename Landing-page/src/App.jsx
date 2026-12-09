import React, { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import {
  Search,
  Copy,
  Check,
  ArrowRight,
  ChevronRight,
  Sparkles,
  Film,
  Layers,
  Type,
  Ribbon,
  Maximize2,
  MoveHorizontal,
  FileCode2,
  Cpu,
  Box,
} from 'lucide-react';
import catalog from './generated/catalog.json';
import { BrandLogo } from './components/BrandLogo.jsx';
import { Footer } from './components/Footer.jsx';

const StudioModal = lazy(() =>
  import('./components/StudioModal.jsx').then((m) => ({ default: m.StudioModal }))
);
const PromptModal = lazy(() =>
  import('./components/PromptModal.jsx').then((m) => ({ default: m.PromptModal }))
);
const ThreeUIModal = lazy(() =>
  import('./components/ThreeUIModal.jsx').then((m) => ({ default: m.ThreeUIModal }))
);
const ThreeUIGallery = lazy(() =>
  import('./components/ThreeUIGallery.jsx').then((m) => ({ default: m.ThreeUIGallery }))
);
const MediaCollectionGallery = lazy(() =>
  import('./components/MediaCollectionGallery.jsx').then((m) => ({ default: m.MediaCollectionGallery }))
);
const MediaCollectionModal = lazy(() =>
  import('./components/MediaCollectionModal.jsx').then((m) => ({ default: m.MediaCollectionModal }))
);

const ICON_THEMES = {
  '3d-view-any-site': { bg: 'linear-gradient(135deg, #18181B 0%, #3F3F46 100%)', fg: '#FFFFFF', Icon: Film },
  'apple-in': { bg: 'linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)', fg: '#FFFFFF', Icon: Layers },
  'google-board-vision': { bg: 'linear-gradient(135deg, #4285F4 0%, #9C7AF2 100%)', fg: '#FFFFFF', Icon: Sparkles },
  'lanch-test-1': { bg: 'linear-gradient(135deg, #F2381A 0%, #FB7185 100%)', fg: '#FFFFFF', Icon: Sparkles },
  'lyrics-01': { bg: 'linear-gradient(135deg, #4C0600 0%, #F2D29B 100%)', fg: '#F2D29B', Icon: Type },
  'lyrics-02': { bg: 'linear-gradient(135deg, #0B3538 0%, #8EA889 100%)', fg: '#C5D5CE', Icon: Type },
  'ribbon-text': { bg: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)', fg: '#FFFFFF', Icon: Ribbon },
  'ribbon-on-num-and-text': { bg: 'linear-gradient(135deg, #2F13AE 0%, #FC7CDE 100%)', fg: '#FFFFFF', Icon: Ribbon },
  'side-in-and-out': { bg: 'linear-gradient(135deg, #09090B 0%, #27272A 100%)', fg: '#FFFFFF', Icon: MoveHorizontal },
  'typography-01': { bg: 'linear-gradient(135deg, #F4F4F5 0%, #E4E4E7 100%)', fg: '#151515', Icon: Type },
  'typography-02': { bg: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)', fg: '#FFFFFF', Icon: Type },
  'typo-03': { bg: 'linear-gradient(135deg, #091015 0%, #0E6B4E 100%)', fg: '#34D399', Icon: Type },
  'zoom-animate-in': { bg: 'linear-gradient(135deg, #0EA5E9 0%, #38BDF8 100%)', fg: '#FFFFFF', Icon: Maximize2 },
};

export default function App() {
  const [activeStudio, setActiveStudio] = useState(null);
  const [activePrompt, setActivePrompt] = useState(null);
  const [activeThreeUI, setActiveThreeUI] = useState(null);
  const [threeuiViewOpen, setThreeuiViewOpen] = useState(false);
  const [initialThreeuiId, setInitialThreeuiId] = useState('');
  const [collectionView, setCollectionView] = useState(null); // 'video-shotcraft' | 'lemo-opuscar' | null
  const [activeCollectionItem, setActiveCollectionItem] = useState(null);
  const [initialCollectionId, setInitialCollectionId] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [copiedCmd, setCopiedCmd] = useState(false);

  const threeuiCount = catalog.threeuiCount || 0;
  const shotcraftCount = catalog.shotcraftCount || 0;
  const opuscarCount = catalog.opuscarCount || 0;

  useEffect(() => {
    const applyHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#studio/')) {
        const slug = hash.slice('#studio/'.length);
        const found = catalog.recrations.find((r) => r.slug === slug);
        if (found) setActiveStudio(found);
      } else if (hash.startsWith('#prompt/')) {
        const id = hash.slice('#prompt/'.length);
        const found = catalog.prompts.find((p) => p.id === id);
        if (found) setActivePrompt(found);
      } else if (hash === '#three-ui') {
        setThreeuiViewOpen(true);
        setCollectionView(null);
        setInitialThreeuiId('');
      } else if (hash.startsWith('#three-ui/')) {
        const id = hash.slice('#three-ui/'.length);
        setThreeuiViewOpen(true);
        setCollectionView(null);
        setInitialThreeuiId(id);
      } else if (hash === '#video-shotcraft') {
        setCollectionView('video-shotcraft');
        setThreeuiViewOpen(false);
        setInitialCollectionId('');
      } else if (hash.startsWith('#video-shotcraft/')) {
        setCollectionView('video-shotcraft');
        setThreeuiViewOpen(false);
        setInitialCollectionId(hash.slice('#video-shotcraft/'.length));
      } else if (hash === '#lemo-opuscar') {
        setCollectionView('lemo-opuscar');
        setThreeuiViewOpen(false);
        setInitialCollectionId('');
      } else if (hash.startsWith('#lemo-opuscar/')) {
        setCollectionView('lemo-opuscar');
        setThreeuiViewOpen(false);
        setInitialCollectionId(hash.slice('#lemo-opuscar/'.length));
      } else {
        setThreeuiViewOpen(false);
        setCollectionView(null);
      }
    };
    applyHash();
    window.addEventListener('hashchange', applyHash);
    return () => window.removeEventListener('hashchange', applyHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setActiveStudio(null);
        setActivePrompt(null);
        setActiveThreeUI(null);
        setActiveCollectionItem(null);
        if (window.location.hash) history.replaceState(null, '', window.location.pathname);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const openStudio = (item) => {
    setActiveStudio(item);
    window.location.hash = `studio/${item.slug}`;
  };

  const closeStudio = () => {
    setActiveStudio(null);
    history.replaceState(null, '', window.location.pathname);
  };

  const openPrompt = (p) => {
    setActivePrompt(p);
    window.location.hash = `prompt/${p.id}`;
  };

  const closePrompt = () => {
    setActivePrompt(null);
    history.replaceState(null, '', window.location.pathname);
  };

  const openThreeUIView = () => {
    setThreeuiViewOpen(true);
    setCollectionView(null);
    window.location.hash = 'three-ui';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeThreeUIView = () => {
    setThreeuiViewOpen(false);
    setCollectionView(null);
    setActiveThreeUI(null);
    setActiveCollectionItem(null);
    history.replaceState(null, '', window.location.pathname);
  };

  const openCollectionView = (name) => {
    setCollectionView(name);
    setThreeuiViewOpen(false);
    setInitialCollectionId('');
    window.location.hash = name;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openCollectionItem = (item) => {
    setActiveCollectionItem(item);
    if (collectionView) {
      window.location.hash = `${collectionView}/${item.id}`;
    }
  };

  const closeCollectionItem = () => {
    setActiveCollectionItem(null);
    if (collectionView) {
      history.replaceState(null, '', `${window.location.pathname}#${collectionView}`);
    } else {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  const openThreeUI = (t) => {
    setActiveThreeUI(t);
    window.location.hash = `three-ui/${t.id}`;
  };

  const closeThreeUI = () => {
    setActiveThreeUI(null);
    if (threeuiViewOpen) {
      history.replaceState(null, '', `${window.location.pathname}#three-ui`);
    } else {
      history.replaceState(null, '', window.location.pathname);
    }
  };

  const copySyncCommand = async () => {
    await navigator.clipboard.writeText('npm run sync');
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  const filteredRecrations = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.recrations;
    return catalog.recrations.filter(
      (r) =>
        r.folderName.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  const filteredPrompts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalog.prompts;
    return catalog.prompts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.relativePath.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="page-shell">
      <header className="site-header">
        <nav className="header-inner" aria-label="Primary navigation">
          <a href="#top" className="brand-link" onClick={closeThreeUIView}>
            <BrandLogo size={22} />
            <span>{catalog.projectName || 'akr.motion'}</span>
          </a>

          <div className="header-actions">
            <a
              href="#recrations"
              className="nav-link"
              onClick={() => {
                setThreeuiViewOpen(false);
                setCollectionView(null);
              }}
            >
              Recrations
            </a>
            <a
              href="#prompt-lib"
              className="nav-link"
              onClick={() => {
                setThreeuiViewOpen(false);
                setCollectionView(null);
              }}
            >
              Prompt-Lib
            </a>
            {catalog.rootReadmeUrl && (
              <button
                className="nav-link"
                onClick={() =>
                  openPrompt({
                    id: 'readme',
                    relativePath: 'README.md',
                    category: 'docs',
                    contentUrl: catalog.rootReadmeUrl,
                  })
                }
              >
                README
              </button>
            )}
            <button
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              title="Search studios & prompts (Ctrl+K)"
              aria-label="Search"
            >
              <Search size={14} strokeWidth={1.6} />
            </button>
            <a href="#recrations" className="status-pill">
              <Cpu size={13} strokeWidth={1.7} />
              <span>{catalog.recrations.length} Studios ★</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="top" className="main-wrap">
        <div className="container">
          {threeuiViewOpen ? (
            <Suspense
              fallback={
                <p style={{ padding: '24px 0', color: 'var(--color-content-secondary)', fontSize: 13 }}>
                  Loading ThreeUI...
                </p>
              }
            >
              <ThreeUIGallery
                catalogUrl={catalog.threeuiCatalogUrl}
                skillUrl={catalog.threeuiSkillUrl}
                totalCount={threeuiCount}
                query={query}
                initialItemId={initialThreeuiId}
                onBack={closeThreeUIView}
                onSelectItem={openThreeUI}
                onOpenSkill={openPrompt}
              />
            </Suspense>
          ) : collectionView === 'video-shotcraft' ? (
            <Suspense
              fallback={
                <p style={{ padding: '24px 0', color: 'var(--color-content-secondary)', fontSize: 13 }}>
                  Loading video-shotcraft...
                </p>
              }
            >
              <MediaCollectionGallery
                id="video-shotcraft"
                title="video-shotcraft"
                catalogUrl={catalog.shotcraftCatalogUrl}
                totalCount={shotcraftCount}
                query={query}
                initialItemId={initialCollectionId}
                onBack={closeThreeUIView}
                onSelectItem={openCollectionItem}
                onOpenDoc={openPrompt}
              />
            </Suspense>
          ) : collectionView === 'lemo-opuscar' ? (
            <Suspense
              fallback={
                <p style={{ padding: '24px 0', color: 'var(--color-content-secondary)', fontSize: 13 }}>
                  Loading lemo-opuscar...
                </p>
              }
            >
              <MediaCollectionGallery
                id="lemo-opuscar"
                title="lemo-opuscar"
                catalogUrl={catalog.opuscarCatalogUrl}
                totalCount={opuscarCount}
                query={query}
                initialItemId={initialCollectionId}
                extraDocs={[
                  catalog.opuscarDirectorUrl && {
                    id: 'opuscar-director',
                    label: 'DIRECTOR.md',
                    relativePath: 'lemo-opuscar/DIRECTOR.md',
                    category: 'lemo-opuscar',
                    contentUrl: catalog.opuscarDirectorUrl,
                  },
                  catalog.opuscarTechniqueUrl && {
                    id: 'opuscar-technique',
                    label: 'TECHNIQUE.md',
                    relativePath: 'lemo-opuscar/TECHNIQUE.md',
                    category: 'lemo-opuscar',
                    contentUrl: catalog.opuscarTechniqueUrl,
                  },
                ].filter(Boolean)}
                onBack={closeThreeUIView}
                onSelectItem={openCollectionItem}
                onOpenDoc={openPrompt}
              />
            </Suspense>
          ) : (
          <div className="stack-12">
            <header className="hero-header">
              <h1 className="hero-title">Curated motion studios for product films</h1>
            </header>

            <section className="content-section">
              <div className="bento-grid">
                <div className="bento-card">
                  <span className="bento-arrow-btn" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={1.5} />
                  </span>
                  <div className="card-description">
                    <div className="card-title">Client Render</div>
                    <div className="card-subtitle">Run WebGL2 studios directly on your device.</div>
                  </div>
                  <button className="cmd-box mono" onClick={copySyncCommand} title="Copy sync command">
                    <span>npm run sync</span>
                    <span className="cmd-copy-icon">
                      {copiedCmd ? <Check size={14} color="#10b981" /> : <Copy size={14} strokeWidth={1.5} />}
                    </span>
                  </button>
                </div>

                <a href="#prompt-lib" className="bento-card">
                  <span className="bento-arrow-btn" aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={1.5} />
                  </span>
                  <div className="card-description">
                    <div className="card-title">Prompt-Lib</div>
                    <div className="card-subtitle">Connect your agent to the Prompt-Lib catalog.</div>
                  </div>
                  <div className="agent-icons" aria-hidden="true">
                    <Film size={22} strokeWidth={1.5} />
                    <Layers size={22} strokeWidth={1.5} />
                    <Sparkles size={22} strokeWidth={1.5} />
                    <Type size={22} strokeWidth={1.5} />
                    <Ribbon size={22} strokeWidth={1.5} />
                    <Maximize2 size={22} strokeWidth={1.5} />
                    <FileCode2 size={22} strokeWidth={1.5} />
                  </div>
                </a>
              </div>

              {/* Section 1: Recrations */}
              <div id="recrations" className="catalog-section">
                <a href="#recrations" className="section-heading">
                  <span>Recrations</span>
                  <ChevronRight size={16} strokeWidth={1.5} color="var(--color-content-muted)" />
                </a>

                <div className="item-list">
                  {filteredRecrations.map((item) => {
                    const theme = ICON_THEMES[item.slug] || {
                      bg: 'linear-gradient(135deg, #27272A 0%, #52525B 100%)',
                      fg: '#FFFFFF',
                      Icon: Film,
                    };
                    const IconComp = theme.Icon;
                    const hasOutput = item.outputs && item.outputs.length > 0;

                    return (
                      <button key={item.id} className="item-row" onClick={() => openStudio(item)}>
                        <div className="item-icon" style={{ background: theme.bg, color: theme.fg }}>
                          <img
                            src={`/icons/${item.slug}.webp`}
                            alt={item.title}
                            width={72}
                            height={46}
                            loading="lazy"
                            decoding="async"
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', position: 'relative', zIndex: 1 }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; }}
                          />
                          <IconComp size={18} strokeWidth={1.9} style={{ position: 'absolute' }} />
                          {hasOutput && <span className="output-dot" title="Has /output preview" style={{ zIndex: 2 }} />}
                        </div>

                        <div className="item-body">
                          <div className="item-top">
                            <span className="item-name">{item.folderName}</span>
                            <div className="item-inline-meta">
                              {hasOutput && <span className="meta-item output-flag">● /output</span>}
                              {item.tags.slice(0, 2).map((tag) => (
                                <span key={tag} className="meta-item">
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                          <p className="item-desc">{item.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Section 2: Prompt-Lib */}
              <div id="prompt-lib" className="catalog-section">
                <a href="#prompt-lib" className="section-heading">
                  <span>Prompt-Lib</span>
                  <ChevronRight size={16} strokeWidth={1.5} color="var(--color-content-muted)" />
                </a>

                <div className="item-list">
                  {threeuiCount > 0 && (
                    <button className="item-row" onClick={openThreeUIView}>
                      <div
                        className="item-icon"
                        style={{
                          background: 'var(--color-content-primary)',
                          color: '#ffffff',
                        }}
                      >
                        <Box size={18} strokeWidth={1.7} />
                      </div>

                      <div className="item-body">
                        <div className="item-top">
                          <span className="item-name">three-ui</span>
                          <div className="item-inline-meta">
                            <span className="meta-item">{threeuiCount} free</span>
                            <span className="meta-item">reuse-skill-akrmade</span>
                          </div>
                        </div>
                        <p className="item-desc">
                          Scraped ThreeUI free components with preview images, SKILL.md, usage, code, and one-pin reuse skill.
                        </p>
                      </div>
                    </button>
                  )}
                  {shotcraftCount > 0 && (
                    <button className="item-row" onClick={() => openCollectionView('video-shotcraft')}>
                      <div
                        className="item-icon"
                        style={{
                          background: 'linear-gradient(135deg, #2563EB 0%, #60A5FA 100%)',
                          color: '#ffffff',
                        }}
                      >
                        <Film size={18} strokeWidth={1.7} />
                      </div>

                      <div className="item-body">
                        <div className="item-top">
                          <span className="item-name">video-shotcraft</span>
                          <div className="item-inline-meta">
                            <span className="meta-item">{shotcraftCount} shots</span>
                            <span className="meta-item">150 previews + recipes</span>
                          </div>
                        </div>
                        <p className="item-desc">
                          Remotion shot recipe library with 124 shot recipe cards, 150 motion previews, and extracted thumbnails.
                        </p>
                      </div>
                    </button>
                  )}
                  {opuscarCount > 0 && (
                    <button className="item-row" onClick={() => openCollectionView('lemo-opuscar')}>
                      <div
                        className="item-icon"
                        style={{
                          background: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
                          color: '#ffffff',
                        }}
                      >
                        <Sparkles size={18} strokeWidth={1.7} />
                      </div>

                      <div className="item-body">
                        <div className="item-top">
                          <span className="item-name">lemo-opuscar</span>
                          <div className="item-inline-meta">
                            <span className="meta-item">{opuscarCount} styles</span>
                            <span className="meta-item">STYLE.md + DEMO.md</span>
                          </div>
                        </div>
                        <p className="item-desc">
                          99 film styles for coding agents with poster stills, MP4 preview films, STYLE.md, and DEMO.md files.
                        </p>
                      </div>
                    </button>
                  )}
                  {filteredPrompts.map((prompt) => (
                    <button key={prompt.id} className="item-row" onClick={() => openPrompt(prompt)}>
                      <div
                        className="item-icon"
                        style={{
                          background: 'var(--color-surface-subtle)',
                          color: 'var(--color-content-primary)',
                        }}
                      >
                        <FileCode2 size={18} strokeWidth={1.7} />
                      </div>

                      <div className="item-body">
                        <div className="item-top">
                          <span className="item-name">{prompt.title}</span>
                          <div className="item-inline-meta">
                            <span className="meta-item">{prompt.category}</span>
                            <span className="meta-item">{prompt.filename}</span>
                          </div>
                        </div>
                        <p className="item-desc">{prompt.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
          )}
        </div>
      </main>

      <Footer
        studioCount={catalog.recrations.length}
        onOpenThreeUI={openThreeUIView}
        onOpenReadme={() => {
          if (catalog.rootReadmeUrl) {
            openPrompt({
              id: 'readme',
              relativePath: 'README.md',
              category: 'docs',
              contentUrl: catalog.rootReadmeUrl,
            });
          }
        }}
      />

      {searchOpen && (
        <div className="search-overlay" onClick={() => setSearchOpen(false)}>
          <div className="search-box" onClick={(e) => e.stopPropagation()}>
            <div className="search-input-wrap">
              <Search size={15} color="var(--color-content-secondary)" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter recrations and prompts..."
              />
              {query && (
                <button
                  style={{ fontSize: 12, color: 'var(--color-content-secondary)' }}
                  onClick={() => setQuery('')}
                >
                  Clear
                </button>
              )}
            </div>
            <div style={{ maxHeight: 340, overflowY: 'auto', padding: '8px 14px' }}>
              {filteredRecrations.map((r) => (
                <button
                  key={r.id}
                  className="item-row"
                  onClick={() => {
                    setSearchOpen(false);
                    openStudio(r);
                  }}
                >
                  <span className="item-name">{r.folderName}</span>
                  <span className="meta-badge">studio</span>
                </button>
              ))}
              {filteredPrompts.map((p) => (
                <button
                  key={p.id}
                  className="item-row"
                  onClick={() => {
                    setSearchOpen(false);
                    openPrompt(p);
                  }}
                >
                  <span className="item-name">{p.title}</span>
                  <span className="meta-badge">{p.category}</span>
                </button>
              ))}
              {threeuiCount > 0 && 'three-ui'.includes(query.trim().toLowerCase()) && (
                <button
                  className="item-row"
                  onClick={() => {
                    setSearchOpen(false);
                    openThreeUIView();
                  }}
                >
                  <span className="item-name">three-ui</span>
                  <span className="meta-badge">{threeuiCount} free</span>
                </button>
              )}
              {shotcraftCount > 0 && 'video-shotcraft'.includes(query.trim().toLowerCase()) && (
                <button
                  className="item-row"
                  onClick={() => {
                    setSearchOpen(false);
                    openCollectionView('video-shotcraft');
                  }}
                >
                  <span className="item-name">video-shotcraft</span>
                  <span className="meta-badge">{shotcraftCount} shots</span>
                </button>
              )}
              {opuscarCount > 0 && 'lemo-opuscar'.includes(query.trim().toLowerCase()) && (
                <button
                  className="item-row"
                  onClick={() => {
                    setSearchOpen(false);
                    openCollectionView('lemo-opuscar');
                  }}
                >
                  <span className="item-name">lemo-opuscar</span>
                  <span className="meta-badge">{opuscarCount} styles</span>
                </button>
              )}
              {filteredRecrations.length === 0 && filteredPrompts.length === 0 && (
                <p style={{ padding: '18px 4px', color: 'var(--color-content-secondary)', fontSize: 13 }}>
                  No matching studios or prompts.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <Suspense fallback={null}>
        {activeStudio && <StudioModal item={activeStudio} onClose={closeStudio} />}
        {activePrompt && <PromptModal prompt={activePrompt} onClose={closePrompt} />}
        {activeThreeUI && <ThreeUIModal item={activeThreeUI} onClose={closeThreeUI} />}
        {activeCollectionItem && (
          <MediaCollectionModal item={activeCollectionItem} onClose={closeCollectionItem} />
        )}
      </Suspense>
    </div>
  );
}
