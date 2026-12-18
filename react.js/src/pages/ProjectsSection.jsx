import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { PROJECT_IMAGES } from "../data/initialData.js";

const GOLD = "#C9A84C";

const styles = `
.projects-section {
  background: #58554b;
  padding: 6.5rem 4rem;
}
.projects-section .section-title {
  color: #fff;
}

.proj-controls {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem 1.5rem;
  margin: 2.5rem 0 3.25rem;
  flex-wrap: wrap;
}
.proj-filter {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
}
.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.18);
  color: rgba(255, 255, 255, 0.78);
  padding: 0.6rem 1.35rem;
  font-size: 0.76rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  border-radius: 999px;
}
.filter-btn svg {
  width: 15px;
  height: 15px;
  flex-shrink: 0;
}
.filter-btn:hover {
  border-color: ${GOLD};
  color: ${GOLD};
  background: rgba(201, 168, 76, 0.08);
  transform: translateY(-1px);
}
.filter-btn.active {
  border-color: ${GOLD};
  background: ${GOLD};
  color: #111111;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(201, 168, 76, 0.32);
}

.proj-status-filter {
  display: inline-flex;
  align-items: center;
}
.status-filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(201, 168, 76, 0.35);
  color: rgba(255, 255, 255, 0.88);
  padding: 0.6rem 1.35rem;
  font-size: 0.76rem;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  border-radius: 999px;
}
.status-filter-btn:hover {
  border-color: ${GOLD};
  background: rgba(201, 168, 76, 0.14);
  color: #fff;
}
.status-filter-btn.active {
  background: rgba(201, 168, 76, 0.22);
  border-color: ${GOLD};
  color: #E8C97A;
  font-weight: 600;
  box-shadow: 0 6px 18px rgba(201, 168, 76, 0.2);
}
.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${GOLD};
  box-shadow: 0 0 0 3px rgba(201, 168, 76, 0.22);
  flex-shrink: 0;
}
.status-filter-btn.active .status-dot {
  background: #E8C97A;
  box-shadow: 0 0 0 4px rgba(201, 168, 76, 0.35);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  align-items: stretch;
}

.proj-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  background: #46433b;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 0.85rem;
  cursor: pointer;
  transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
              border-color 0.35s ease,
              box-shadow 0.35s ease;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.24);
}
.proj-card:hover {
  transform: translateY(-6px);
  border-color: rgba(201, 168, 76, 0.45);
  box-shadow: 0 22px 44px rgba(0, 0, 0, 0.42);
}
.proj-card:focus-visible {
  outline: 2px solid ${GOLD};
  outline-offset: 3px;
}

.proj-card-img-wrap {
  width: 100%;
  aspect-ratio: 16 / 10;
  overflow: hidden;
  position: relative;
  border-radius: 12px;
  background: #3a3730;
  flex-shrink: 0;
}
.proj-card-img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
}
.proj-card:hover .proj-card-img-wrap img {
  transform: scale(1.06);
}

.proj-cat-badge {
  position: absolute;
  top: 0.85rem;
  left: 0.85rem;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.35rem 0.85rem;
  border-radius: 999px;
  background: rgba(18, 18, 16, 0.78);
  border: 1px solid rgba(201, 168, 76, 0.45);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  font-size: 0.68rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: #E8C97A;
  font-weight: 600;
}

.proj-card-body {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.1rem 0.35rem 0.35rem;
  flex: 1;
}
.proj-card-info {
  min-width: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  align-self: stretch;
}
.proj-name {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.25rem;
  color: #ffffff;
  font-weight: 500;
  line-height: 1.3;
  margin: 0;
}
.proj-loc {
  font-size: 0.84rem;
  color: rgba(255, 255, 255, 0.68);
  margin-top: 0.45rem;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
}
.proj-loc svg {
  width: 14px;
  height: 14px;
  color: ${GOLD};
  flex-shrink: 0;
}

.proj-arrow-btn {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid rgba(201, 168, 76, 0.45);
  background: rgba(255, 255, 255, 0.05);
  color: ${GOLD};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  cursor: pointer;
  transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.proj-arrow-btn svg {
  width: 17px;
  height: 17px;
  transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
}
.proj-card:hover .proj-arrow-btn,
.proj-arrow-btn:hover {
  background: ${GOLD};
  border-color: ${GOLD};
  color: #111111;
  box-shadow: 0 6px 16px rgba(201, 168, 76, 0.32);
}
.proj-card:hover .proj-arrow-btn svg,
.proj-arrow-btn:hover svg {
  transform: translate(2px, -2px);
}

/* Project Detail Modal */
.proj-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.78);
  backdrop-filter: blur(6px);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1.5rem;
}
.proj-modal-card {
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  overflow-y: auto;
  background: #3f3c35;
  border: 1px solid rgba(201, 168, 76, 0.35);
  border-radius: 16px;
  padding: 1.5rem;
  color: #fff;
  box-shadow: 0 28px 60px rgba(0, 0, 0, 0.6);
  position: relative;
}
.proj-modal-close {
  position: absolute;
  top: 1.25rem;
  right: 1.25rem;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.25);
  background: rgba(18, 18, 16, 0.75);
  color: #fff;
  font-size: 1.1rem;
  cursor: pointer;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
}
.proj-modal-close:hover {
  background: ${GOLD};
  border-color: ${GOLD};
  color: #111;
}
.proj-modal-img {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
  border-radius: 12px;
  display: block;
}
.proj-modal-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.65rem;
  margin-top: 1.25rem;
}
.proj-modal-pill {
  font-size: 0.7rem;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  padding: 0.32rem 0.75rem;
  border-radius: 999px;
  background: rgba(201, 168, 76, 0.16);
  border: 1px solid rgba(201, 168, 76, 0.38);
  color: #E8C97A;
  font-weight: 600;
}
.proj-modal-title {
  font-family: 'Playfair Display', Georgia, serif;
  font-size: 1.75rem;
  color: #fff;
  margin: 0.85rem 0 0.4rem;
}
.proj-modal-desc {
  margin-top: 1rem;
  color: rgba(255, 255, 255, 0.8);
  font-size: 0.94rem;
  line-height: 1.7;
}
.proj-modal-specs {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.85rem;
  margin-top: 1.25rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.proj-modal-spec-label {
  font-size: 0.68rem;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.5);
}
.proj-modal-spec-val {
  font-size: 0.9rem;
  color: #fff;
  margin-top: 0.2rem;
}

@media (max-width: 1024px) {
  .projects-section {
    padding: 5.5rem 2.25rem;
  }
  .projects-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
}

@media (max-width: 768px) {
  .projects-section {
    padding: 4rem 1.25rem;
  }
  .proj-controls {
    margin: 2rem 0 2.5rem;
    gap: 0.85rem;
  }
  .proj-filter {
    gap: 0.55rem;
  }
  .filter-btn,
  .status-filter-btn {
    padding: 0.52rem 1rem;
    font-size: 0.72rem;
    letter-spacing: 1.2px;
  }
  .projects-grid {
    grid-template-columns: 1fr;
    gap: 1.35rem;
  }
  .proj-modal-specs {
    grid-template-columns: 1fr;
  }
}

@media (prefers-reduced-motion: reduce) {
  .proj-card,
  .proj-card-img-wrap img,
  .proj-arrow-btn,
  .proj-arrow-btn svg,
  .filter-btn,
  .status-filter-btn {
    transition: none;
    transform: none;
  }
}
`;

function FilterIcon({ category }) {
  switch (category) {
    case "Residential":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 10.5 12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      );
    case "Commercial":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="4" y="3" width="16" height="18" rx="1.5" />
          <path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3" />
        </svg>
      );
    case "Industrial":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 20V9l6 4V9l6 4V4h8v16H2Z" />
          <path d="M17 8h2M17 12h2M17 16h2" />
        </svg>
      );
    case "Interior":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 13V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v5" />
          <path d="M2 13h20v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4Z" />
          <path d="M6 19v2M18 19v2" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
  }
}

function LocationPinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  );
}

const BASE_FILTERS = ["All", "Residential", "Commercial", "Industrial"];

export default function ProjectsSection({ projects = [] }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const [localFilter, setLocalFilter] = useState("All");
  const [onlyOngoing, setOnlyOngoing] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const filterCategories = useMemo(() => {
    const hasInterior = projects.some(
      (p) => (p.category || "").trim().toLowerCase() === "interior"
    );
    return hasInterior ? [...BASE_FILTERS, "Interior"] : BASE_FILTERS;
  }, [projects]);

  const matchedParamCategory = categoryParam
    ? filterCategories.find(
        (c) => c.toLowerCase() === categoryParam.trim().toLowerCase()
      )
    : null;
  const activeFilter = matchedParamCategory || localFilter;

  const handleSelectCategory = (cat) => {
    setLocalFilter(cat);
    if (categoryParam) {
      const next = new URLSearchParams(searchParams);
      next.delete("category");
      setSearchParams(next, { replace: true });
    }
  };

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory =
        activeFilter === "All" ||
        (p.category || "").trim().toLowerCase() === activeFilter.toLowerCase();
      const isOngoing = (p.status || "").toLowerCase().includes("ongoing");
      const matchesStatus = !onlyOngoing || isOngoing;
      return matchesCategory && matchesStatus;
    });
  }, [projects, activeFilter, onlyOngoing]);

  const getFallbackImage = (index) =>
    PROJECT_IMAGES.length > 0
      ? PROJECT_IMAGES[index % PROJECT_IMAGES.length]
      : "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&q=80";

  const getProjectImage = (p, index) =>
    (p.imageUrl && p.imageUrl.trim()) ||
    (Array.isArray(p.images) && p.images.length > 0 && p.images[0]) ||
    getFallbackImage(index);

  return (
    <>
      <style>{styles}</style>

      <section id="projects" className="projects-section">
        <div className="container">
          <div className="section-label">Our Work</div>
          <h2 className="section-title">
            Featured <em>Projects</em>
          </h2>
          <div className="section-divider" />

          {/* Category Filters + Separate Status Filter */}
          <div className="proj-controls">
            <div className="proj-filter" role="tablist" aria-label="Project categories">
              {filterCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`filter-btn${activeFilter === cat ? " active" : ""}`}
                  onClick={() => handleSelectCategory(cat)}
                >
                  <FilterIcon category={cat} />
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <div className="proj-status-filter">
              <button
                type="button"
                aria-pressed={onlyOngoing}
                className={`status-filter-btn${onlyOngoing ? " active" : ""}`}
                onClick={() => setOnlyOngoing((prev) => !prev)}
              >
                <span className="status-dot" aria-hidden="true" />
                <span>Ongoing Projects</span>
              </button>
            </div>
          </div>

          {/* Grid or Empty State */}
          {projects.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "4rem 2rem",
                background: "rgba(255,255,255,0.02)",
                border: "1px dashed rgba(255,255,255,0.15)",
                borderRadius: "12px",
                margin: "2rem auto",
                maxWidth: "600px",
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🏛️</div>
              <h3
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "1.3rem",
                  color: "#fff",
                  marginBottom: "0.5rem",
                }}
              >
                Portfolio In Progress
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.55)",
                  fontSize: "0.9rem",
                  margin: 0,
                }}
              >
                Featured projects are being updated. Check back soon or contact us to see recent work.
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div
              style={{
                textAlign: "center",
                padding: "3rem 1.5rem",
                color: "rgba(255,255,255,0.6)",
              }}
            >
              No {onlyOngoing ? "ongoing " : ""}projects found
              {activeFilter !== "All" ? ` under the "${activeFilter}" category` : ""}.
            </div>
          ) : (
            <div className="projects-grid">
              {filtered.map((p, i) => {
                const fallbackImg = getFallbackImage(i);
                const imgSrc = getProjectImage(p, i);
                const title = (p.name || "").trim() || "Untitled Project";
                const category = (p.category || "").trim() || "Project";
                const location = (p.location || "").trim();

                return (
                  <article
                    key={p.id ?? `${title}-${i}`}
                    className="proj-card"
                    tabIndex={0}
                    role="button"
                    aria-label={`View details for ${title}`}
                    onClick={() => setSelectedProject({ project: p, imgSrc, fallbackImg })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject({ project: p, imgSrc, fallbackImg });
                      }
                    }}
                  >
                    <div className="proj-card-img-wrap">
                      <span className="proj-cat-badge">{category}</span>
                      <img
                        src={imgSrc}
                        alt={title}
                        loading="lazy"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = fallbackImg;
                        }}
                      />
                    </div>

                    <div className="proj-card-body">
                      <div className="proj-card-info">
                        <h3 className="proj-name">{title}</h3>
                        {location && (
                          <div className="proj-loc">
                            <LocationPinIcon />
                            <span>{location}</span>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        className="proj-arrow-btn"
                        aria-label={`Open ${title} details`}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject({ project: p, imgSrc, fallbackImg });
                        }}
                      >
                        <ArrowUpRightIcon />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {selectedProject && (
        <div
          className="proj-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.project.name || "Project details"}
          onClick={() => setSelectedProject(null)}
        >
          <div className="proj-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="proj-modal-close"
              aria-label="Close project details"
              onClick={() => setSelectedProject(null)}
            >
              ✕
            </button>
            <img
              className="proj-modal-img"
              src={selectedProject.imgSrc}
              alt={selectedProject.project.name || "Project"}
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = selectedProject.fallbackImg;
              }}
            />
            <div className="proj-modal-meta">
              {selectedProject.project.category && (
                <span className="proj-modal-pill">{selectedProject.project.category}</span>
              )}
              {selectedProject.project.status && (
                <span className="proj-modal-pill">{selectedProject.project.status}</span>
              )}
            </div>
            <h3 className="proj-modal-title">{selectedProject.project.name}</h3>
            {selectedProject.project.location && (
              <div className="proj-loc">
                <LocationPinIcon />
                <span>{selectedProject.project.location}</span>
              </div>
            )}
            {(selectedProject.project.description || selectedProject.project.desc) && (
              <p className="proj-modal-desc">
                {selectedProject.project.description || selectedProject.project.desc}
              </p>
            )}
            {(selectedProject.project.area || selectedProject.project.client) && (
              <div className="proj-modal-specs">
                {selectedProject.project.area && (
                  <div>
                    <div className="proj-modal-spec-label">Project Area</div>
                    <div className="proj-modal-spec-val">{selectedProject.project.area}</div>
                  </div>
                )}
                {selectedProject.project.client && (
                  <div>
                    <div className="proj-modal-spec-label">Client</div>
                    <div className="proj-modal-spec-val">{selectedProject.project.client}</div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
