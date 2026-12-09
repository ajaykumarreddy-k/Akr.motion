import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUp,
  Box,
  Check,
  Copy,
  FileCode2,
  Film,
  Globe,
  Layers,
  Sparkles,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo.jsx';

const CONTACT_EMAIL = 'ajaykumarreddykrishnareddygari@gmail.com';
const GITHUB_URL = 'https://github.com/ajaykumarreddy-k';
const LINKEDIN_URL = 'https://www.linkedin.com';
const PORTFOLIO_URL = '#top';

export function Footer({ onOpenThreeUI, onOpenReadme, studioCount = 0 }) {
  const introVideoRef = useRef(null);
  const breatheVideoRef = useRef(null);
  const [showBreathe, setShowBreathe] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const intro = introVideoRef.current;
    if (!intro) return;

    const startIntro = () => {
      intro.play().catch(() => {});
    };

    intro.addEventListener('canplay', startIntro, { once: true });
    startIntro();

    return () => {
      intro.removeEventListener('canplay', startIntro);
    };
  }, []);

  const handleIntroEnded = () => {
    const breathe = breatheVideoRef.current;
    if (breathe) {
      breathe.currentTime = 0;
      breathe.play().catch(() => {});
    }
    setShowBreathe(true);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer" aria-label="Site footer">
      {/* Zoomed & fitted botanical garden video background */}
      <div className="footer-bg-video-wrap" aria-hidden="true">
        <video
          ref={introVideoRef}
          src="/media/garden-akr-motion-typed.mp4"
          muted
          playsInline
          autoPlay
          preload="auto"
          onEnded={handleIntroEnded}
          className={`footer-bg-video${showBreathe ? ' is-hidden' : ''}`}
        />
        <video
          ref={breatheVideoRef}
          src="/media/garden-akr-motion-breathe.mp4"
          muted
          playsInline
          loop
          preload="auto"
          className={`footer-bg-video${showBreathe ? '' : ' is-hidden'}`}
        />
      </div>
      <div className="footer-bg-scrim" aria-hidden="true" />

      {/* Top-center inverted logo (no background) + akr.motion near the curve */}
      <div className="footer-top-brand">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            scrollToTop();
          }}
          className="footer-top-brand-link"
          aria-label="akr.motion — Back to top"
        >
          <BrandLogo size={26} />
          <span>akr.motion</span>
        </a>
      </div>

      <div className="footer-inner">
        {/* Middle contact & studio quick-links row */}
        <div className="footer-contact-row">
          <button
            type="button"
            className="footer-email-btn"
            onClick={handleCopyEmail}
            title="Copy studio email"
          >
            <span>{CONTACT_EMAIL}</span>
            <span className="footer-copy-pill">
              {copiedEmail ? (
                <>
                  <Check size={13} strokeWidth={2.2} />
                  <span>Copied</span>
                </>
              ) : (
                <Copy size={13} strokeWidth={1.8} />
              )}
            </span>
          </button>

          <div className="footer-social-icons" role="group" aria-label="Social and studio links">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-link"
              title="GitHub"
              aria-label="GitHub"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                <path d="M9 18c-4.51 2-5-2-7-2" />
              </svg>
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noreferrer"
              className="footer-icon-link"
              title="LinkedIn"
              aria-label="LinkedIn"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href={PORTFOLIO_URL}
              target={PORTFOLIO_URL.startsWith('http') ? '_blank' : undefined}
              rel={PORTFOLIO_URL.startsWith('http') ? 'noreferrer' : undefined}
              className="footer-icon-link"
              title="Portfolio"
              aria-label="Portfolio"
            >
              <Globe size={16} strokeWidth={1.9} />
            </a>
            <a href="#recrations" className="footer-icon-link" title="Recrations">
              <Film size={16} strokeWidth={1.8} />
            </a>
            <a href="#prompt-lib" className="footer-icon-link" title="Prompt-Lib">
              <FileCode2 size={16} strokeWidth={1.8} />
            </a>
            <button
              type="button"
              className="footer-icon-link"
              onClick={onOpenThreeUI}
              title="ThreeUI Gallery"
            >
              <Box size={16} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="footer-icon-link"
              onClick={onOpenReadme}
              title="README"
            >
              <Layers size={16} strokeWidth={1.8} />
            </button>
            <button
              type="button"
              className="footer-icon-link"
              onClick={scrollToTop}
              title="Back to top"
            >
              <ArrowUp size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>

        {/* Bottom nav links & copyright */}
        <div className="footer-meta-row">
          <nav className="footer-nav" aria-label="Footer navigation">
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="footer-nav-link">
              GitHub
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="footer-nav-link">
              LinkedIn
            </a>
            <a
              href={PORTFOLIO_URL}
              target={PORTFOLIO_URL.startsWith('http') ? '_blank' : undefined}
              rel={PORTFOLIO_URL.startsWith('http') ? 'noreferrer' : undefined}
              className="footer-nav-link"
            >
              Portfolio
            </a>
            <a href="#recrations" className="footer-nav-link">
              Recrations
            </a>
            <a href="#prompt-lib" className="footer-nav-link">
              Prompt-Lib
            </a>
            <button type="button" className="footer-nav-link" onClick={onOpenThreeUI}>
              ThreeUI
            </button>
            <button type="button" className="footer-nav-link" onClick={onOpenReadme}>
              README
            </button>
          </nav>

          <p className="footer-copyright">
            <Sparkles size={12} strokeWidth={1.8} className="footer-sparkle" aria-hidden="true" />
            <span>
              &copy; {new Date().getFullYear()} akr.motion &middot; {studioCount} Curated Studios.
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
