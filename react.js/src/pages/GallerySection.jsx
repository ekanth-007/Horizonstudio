import { useState, useMemo, useEffect, useCallback } from "react";

const GOLD = "#C9A84C";
const FALLBACK_GALLERY_IMG =
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80";

const styles = `
.gallery-section {
  background: #ffffff;
  padding: 6.5rem 4rem;
}
.gallery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-top: 3.5rem;
}
.gal-item {
  overflow: hidden;
  position: relative;
  cursor: pointer;
  border-radius: 10px;
  background: #f1efe9;
  box-shadow: 0 8px 24px rgba(0,0,0,0.06);
  aspect-ratio: 4 / 3;
}
.gal-item:focus-visible {
  outline: 2px solid ${GOLD};
  outline-offset: 3px;
}
.gal-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
}
.gal-item:hover img,
.gal-item:focus-visible img {
  transform: scale(1.06);
}
.gal-zoom-badge {
  position: absolute;
  top: 0.85rem;
  right: 0.85rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(18, 18, 16, 0.72);
  border: 1px solid rgba(201, 168, 76, 0.5);
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transform: scale(0.9);
  transition: opacity 0.25s ease, transform 0.25s ease, background 0.25s ease;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
  z-index: 2;
  pointer-events: none;
}
.gal-zoom-badge svg {
  width: 16px;
  height: 16px;
}
.gal-item:hover .gal-zoom-badge,
.gal-item:focus-visible .gal-zoom-badge {
  opacity: 1;
  transform: scale(1);
}
.gal-caption {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(to top, rgba(44,42,36,0.92) 0%, rgba(44,42,36,0.55) 70%, transparent 100%);
  color: #fff;
  padding: 1.75rem 1.25rem 1rem;
  font-size: 0.85rem;
  letter-spacing: 0.4px;
  line-height: 1.45;
  transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
  border-bottom: 2px solid ${GOLD};
}
.gal-item:hover .gal-caption,
.gal-item:focus-within .gal-caption {
  transform: translateY(0);
}

/* Lightbox */
.gal-lightbox-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(12, 12, 10, 0.88);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  z-index: 2100;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}
.gal-lightbox-dialog {
  position: relative;
  max-width: 980px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.gal-lightbox-frame {
  position: relative;
  width: 100%;
  max-height: 78vh;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 12px;
  overflow: hidden;
  background: #1b1a17;
  border: 1px solid rgba(201, 168, 76, 0.3);
  box-shadow: 0 28px 64px rgba(0, 0, 0, 0.65);
}
.gal-lightbox-frame img {
  max-width: 100%;
  max-height: 78vh;
  width: auto;
  height: auto;
  object-fit: contain;
  display: block;
}
.gal-lightbox-close {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.28);
  background: rgba(18, 18, 16, 0.78);
  color: #fff;
  font-size: 1.15rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 3;
}
.gal-lightbox-close:hover {
  background: ${GOLD};
  border-color: ${GOLD};
  color: #111;
}
.gal-lightbox-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(201, 168, 76, 0.45);
  background: rgba(18, 18, 16, 0.75);
  color: ${GOLD};
  font-size: 1.5rem;
  line-height: 1;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 3;
}
.gal-lightbox-nav:hover {
  background: ${GOLD};
  border-color: ${GOLD};
  color: #111;
}
.gal-lightbox-nav.prev { left: 0.9rem; }
.gal-lightbox-nav.next { right: 0.9rem; }
.gal-lightbox-footer {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  color: #fff;
  padding: 0 0.25rem;
}
.gal-lightbox-caption {
  font-size: 0.95rem;
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.5;
}
.gal-lightbox-count {
  font-size: 0.78rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: ${GOLD};
  font-weight: 600;
  flex-shrink: 0;
}

@media (hover: none) {
  .gal-caption {
    transform: translateY(0);
  }
  .gal-zoom-badge {
    opacity: 1;
    transform: scale(1);
  }
}

@media (max-width: 1024px) {
  .gallery-section { padding: 5.5rem 2.25rem; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); gap: 1.25rem; }
}

@media (max-width: 768px) {
  .gallery-section { padding: 4rem 1.25rem; }
  .gallery-grid { grid-template-columns: 1fr; margin-top: 2.5rem; }
  .gal-caption { transform: translateY(0); }
  .gal-lightbox-nav { width: 38px; height: 38px; font-size: 1.25rem; }
}

@media (prefers-reduced-motion: reduce) {
  .gal-item img,
  .gal-caption,
  .gal-zoom-badge,
  .gal-lightbox-close,
  .gal-lightbox-nav {
    transition: none;
  }
}
`;

export default function GallerySection({ gallery = [] }) {
  const items = useMemo(
    () =>
      gallery
        .filter((g) => typeof g?.url === "string" && g.url.trim().length > 0)
        .map((g) => ({ ...g, url: g.url.trim() })),
    [gallery]
  );

  const [selectedIndex, setSelectedIndex] = useState(null);
  const activeItem =
    selectedIndex !== null && items[selectedIndex] ? items[selectedIndex] : null;

  const closeModal = useCallback(() => setSelectedIndex(null), []);
  const showPrev = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null || items.length === 0 ? null : (idx - 1 + items.length) % items.length
    );
  }, [items.length]);
  const showNext = useCallback(() => {
    setSelectedIndex((idx) =>
      idx === null || items.length === 0 ? null : (idx + 1) % items.length
    );
  }, [items.length]);

  useEffect(() => {
    if (!activeItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeModal();
      else if (e.key === "ArrowLeft" && items.length > 1) showPrev();
      else if (e.key === "ArrowRight" && items.length > 1) showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeItem, items.length, closeModal, showPrev, showNext]);

  return (
    <>
      <style>{styles}</style>

      <section id="gallery" className="gallery-section">
        <div className="container">
          <div className="section-label">Visual Journey</div>
          <h2 className="section-title">
            Visual <em>Archive</em>
          </h2>
          <div className="section-divider" />

          {items.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "3rem 1.5rem",
                background: "#fafafa",
                border: "1px dashed rgba(0,0,0,0.12)",
                borderRadius: "10px",
                margin: "2rem auto",
                maxWidth: "600px",
              }}
            >
              <div style={{ fontSize: "2rem", marginBottom: "0.75rem" }}>
                📸
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.2rem",
                  color: "#111",
                  marginBottom: "0.5rem",
                }}
              >
                Gallery Updating
              </h3>
              <p style={{ color: "#666", fontSize: "0.88rem", margin: 0 }}>
                Site photography and visual documentation will appear here once
                published.
              </p>
            </div>
          ) : (
            <div className="gallery-grid">
              {items.map((g, idx) => {
                const label = (g.caption || "").trim() || "HorizonStudio Site Project";
                return (
                  <div
                    key={g.id ?? `${g.url}-${idx}`}
                    className="gal-item"
                    role="button"
                    tabIndex={0}
                    aria-label={`View gallery image: ${label}`}
                    onClick={() => setSelectedIndex(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedIndex(idx);
                      }
                    }}
                  >
                    <span className="gal-zoom-badge" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M15 3h6v6" />
                        <path d="M9 21H3v-6" />
                        <path d="m21 3-7 7" />
                        <path d="m3 21 7-7" />
                      </svg>
                    </span>
                    <img
                      src={g.url}
                      alt={label}
                      loading="lazy"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = FALLBACK_GALLERY_IMG;
                      }}
                    />
                    {g.caption && g.caption.trim() && (
                      <div className="gal-caption">{g.caption.trim()}</div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {activeItem && (
        <div
          className="gal-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.caption?.trim() || "Gallery image preview"}
          onClick={closeModal}
        >
          <div
            className="gal-lightbox-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gal-lightbox-frame">
              <button
                type="button"
                className="gal-lightbox-close"
                aria-label="Close image preview"
                onClick={closeModal}
              >
                ✕
              </button>
              {items.length > 1 && (
                <>
                  <button
                    type="button"
                    className="gal-lightbox-nav prev"
                    aria-label="Previous image"
                    onClick={showPrev}
                  >
                    ‹
                  </button>
                  <button
                    type="button"
                    className="gal-lightbox-nav next"
                    aria-label="Next image"
                    onClick={showNext}
                  >
                    ›
                  </button>
                </>
              )}
              <img
                src={activeItem.url}
                alt={activeItem.caption?.trim() || "HorizonStudio Site Project"}
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = FALLBACK_GALLERY_IMG;
                }}
              />
            </div>

            <div className="gal-lightbox-footer">
              <div className="gal-lightbox-caption">
                {activeItem.caption?.trim() || "HorizonStudio Visual Archive"}
              </div>
              <div className="gal-lightbox-count">
                {selectedIndex + 1} / {items.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
