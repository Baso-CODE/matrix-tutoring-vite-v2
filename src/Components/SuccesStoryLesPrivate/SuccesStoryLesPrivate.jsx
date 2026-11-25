import { ChevronDown, ChevronUp, X, ZoomIn } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { successStoryDummy } from "../../helper/DummyData/successStory.data";
import "./SuccessStoryLesPrivate.css";

/* =========================================================
   RESPONSIVE CONFIGURATION
========================================================= */

const MOBILE_QUERY = "(max-width: 1024px)";

const getBatchSize = () => {
  if (typeof window === "undefined") return 8;

  return window.matchMedia(MOBILE_QUERY).matches ? 8 : 9;
};

/* =========================================================
   SUCCESS STORY COMPONENT
========================================================= */

const SuccessStoryLesPrivate = ({ location }) => {
  const sectionRef = useRef(null);

  const [selectedStory, setSelectedStory] = useState(null);

  const [batchSize, setBatchSize] = useState(getBatchSize);

  const [visiblePages, setVisiblePages] = useState(1);

  const totalItems = successStoryDummy.length;

  const visibleCount = Math.min(visiblePages * batchSize, totalItems);

  const visibleStories = successStoryDummy.slice(0, visibleCount);

  const remainingItems = totalItems - visibleCount;

  const hasMore = visibleCount < totalItems;

  const canShowLess = visiblePages > 1;

  /* =======================================================
     RESPONSIVE LISTENER
  ======================================================= */

  useEffect(() => {
    const mediaQuery = window.matchMedia(MOBILE_QUERY);

    const handleMediaChange = () => {
      setBatchSize(mediaQuery.matches ? 8 : 9);
    };

    handleMediaChange();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", handleMediaChange);

      return () => {
        mediaQuery.removeEventListener("change", handleMediaChange);
      };
    }

    // Fallback Safari versi lama.
    mediaQuery.addListener(handleMediaChange);

    return () => {
      mediaQuery.removeListener(handleMediaChange);
    };
  }, []);

  /* =======================================================
     LIGHTBOX
  ======================================================= */

  useEffect(() => {
    if (!selectedStory) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedStory(null);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedStory]);

  /* =======================================================
     LOAD MORE HANDLER
  ======================================================= */

  const handleLoadMore = () => {
    setVisiblePages((previous) => previous + 1);
  };

  const handleShowLess = () => {
    setVisiblePages(1);

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    sectionRef.current?.scrollIntoView({
      behavior: reducedMotion ? "instant" : "smooth",
      block: "start",
    });
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      <section ref={sectionRef} className="container-all success-story-section">
        <div className="success-story-container">
          <h2>Success Story</h2>

          <p className="success-story-description">
            Tim kami telah membantu siswa diterima di berbagai universitas
            berikut:
          </p>

          {/* SUCCESS STORY GRID */}
          <div className="success-story-content">
            {visibleStories.map((data, index) => (
              <button
                type="button"
                className="success-story-item"
                key={data.id ?? index}
                onClick={() => setSelectedStory(data)}
                aria-label={`Lihat Success Story ${
                  data.name || `siswa ${index + 1}`
                }`}>
                <img
                  loading="lazy"
                  decoding="async"
                  src={data.link_image}
                  alt={`Success Story siswa ${
                    data.name || ""
                  } - Matrix Tutoring ${
                    location ? `di ${location}` : "Indonesia"
                  }`}
                />

                <span className="success-story-zoom" aria-hidden="true">
                  <ZoomIn />
                </span>
              </button>
            ))}
          </div>

          {/* EMPTY STATE */}
          {totalItems === 0 && (
            <p className="success-story-empty">
              Belum ada Success Story yang tersedia.
            </p>
          )}

          {/* LOAD MORE CONTROLS */}
          {totalItems > 0 && (
            <div className="success-story-load-more-wrapper">
              {/* COUNTER */}
              <p className="success-story-counter" aria-live="polite">
                Menampilkan <strong>{visibleCount}</strong> dari{" "}
                <strong>{totalItems}</strong> Success Story
              </p>

              {/* PROGRESS BAR */}
              <div
                className="success-story-progress"
                role="progressbar"
                aria-label="Success Story ditampilkan"
                aria-valuemin={0}
                aria-valuemax={totalItems}
                aria-valuenow={visibleCount}>
                <span
                  className="success-story-progress-fill"
                  style={{
                    width: `${(visibleCount / totalItems) * 100}%`,
                  }}
                />
              </div>

              {/* LIQUID GLASS LOAD MORE BUTTON */}
              {hasMore && (
                <button
                  type="button"
                  className="success-story-load-more"
                  onClick={handleLoadMore}>
                  <span className="success-story-load-more-text">
                    Lihat Success Story Lainnya
                  </span>

                  <span className="success-story-load-more-count">
                    +{Math.min(batchSize, remainingItems)}
                  </span>

                  <ChevronDown
                    className="success-story-load-more-icon"
                    aria-hidden="true"
                  />
                </button>
              )}

              {/* SHOW LESS BUTTON */}
              {canShowLess && (
                <button
                  type="button"
                  className="success-story-show-less"
                  onClick={handleShowLess}>
                  <ChevronUp aria-hidden="true" />

                  <span>Tampilkan Lebih Sedikit</span>
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* SUCCESS STORY LIGHTBOX */}
      {selectedStory && (
        <div
          className="success-story-modal"
          role="dialog"
          aria-modal="true"
          aria-label={`Success Story ${
            selectedStory.name || "Matrix Tutoring"
          }`}
          onClick={() => setSelectedStory(null)}>
          <button
            type="button"
            className="success-story-modal-close"
            onClick={() => setSelectedStory(null)}
            aria-label="Tutup Success Story">
            <X />
          </button>

          <div
            className="success-story-modal-content"
            onClick={(event) => event.stopPropagation()}>
            <img
              src={selectedStory.link_image}
              alt={`Success Story siswa ${
                selectedStory.name || ""
              } - Matrix Tutoring ${location ? `di ${location}` : "Indonesia"}`}
              className="success-story-modal-image"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default SuccessStoryLesPrivate;
