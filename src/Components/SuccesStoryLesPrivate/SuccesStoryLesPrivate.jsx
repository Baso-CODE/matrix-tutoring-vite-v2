import { Pause, Play, X, ZoomIn } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { successStoryDummy } from "../../helper/DummyData/successStory.data";
import "./SuccessStoryLesPrivate.css";

/* =========================================================
   SUCCESS STORY COMPONENT
========================================================= */

const SuccessStoryLesPrivate = ({ location }) => {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const dialogId = useId();

  const pointerRef = useRef({
    x: 0,
    y: 0,
    moved: false,
  });

  const [swiper, setSwiper] = useState(null);
  const [selectedStory, setSelectedStory] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [canSlide, setCanSlide] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const totalItems = successStoryDummy.length;
  const isModalOpen = selectedStory !== null;

  /* =======================================================
     REDUCED MOTION
  ======================================================= */

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = () => {
      setReducedMotion(media.matches);
    };

    handleChange();

    if (media.addEventListener) {
      media.addEventListener("change", handleChange);

      return () => {
        media.removeEventListener("change", handleChange);
      };
    }

    media.addListener(handleChange);

    return () => {
      media.removeListener(handleChange);
    };
  }, []);

  /* =======================================================
     LIGHTBOX CONTROL
  ======================================================= */

  const openStory = (story, trigger) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    triggerRef.current = trigger;

    swiper?.autoplay?.stop();

    setSelectedStory(story);

    dialog.showModal();
  };

  const closeStory = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedStory(null);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  };

  /* =======================================================
     AUTOPLAY CONTROL
  ======================================================= */

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;

    if (isModalOpen || isPaused || isHovered || reducedMotion || !canSlide) {
      swiper.autoplay?.stop();
    } else if (!swiper.autoplay?.running) {
      swiper.autoplay?.start();
    }
  }, [swiper, isModalOpen, isPaused, isHovered, reducedMotion, canSlide]);

  /* =======================================================
     BACKGROUND SCROLL LOCK
  ======================================================= */

  useEffect(() => {
    if (!isModalOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isModalOpen]);

  /* =======================================================
     DYNAMIC IMAGE ALT TEXT
  ======================================================= */

  const getImageAlt = (story) => {
    return `Success Story siswa${
      story.name ? ` ${story.name}` : ""
    } - Matrix Tutoring ${
      location?.trim() ? `di ${location.trim()}` : "di Indonesia"
    }`;
  };

  /* =======================================================
     RENDER
  ======================================================= */

  return (
    <>
      <section className="container-all success-story-section">
        <div className="success-story-container">
          {/* HEADER */}

          <h2>Success Story</h2>

          <p className="success-story-description">
            Tim kami telah membantu siswa diterima di berbagai universitas
            berikut:
          </p>

          {/* =============================================
              LIQUID GLASS SWIPER
          ============================================== */}

          {totalItems > 0 && (
            <div
              className="success-story-glass-wrapper"
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") {
                  setIsHovered(true);
                }
              }}
              onPointerLeave={() => {
                setIsHovered(false);
              }}>
              <Swiper
                onSwiper={(instance) => {
                  setSwiper(instance);
                  setCanSlide(!instance.isLocked);

                  if (reducedMotion || instance.isLocked) {
                    instance.autoplay?.stop();
                  }
                }}
                onLock={() => setCanSlide(false)}
                onUnlock={() => setCanSlide(true)}
                modules={[Autoplay, Pagination, A11y]}
                slidesPerView={2}
                spaceBetween={10}
                speed={reducedMotion ? 0 : 550}
                rewind={totalItems > 1}
                watchOverflow={true}
                preventClicks={true}
                preventClicksPropagation={true}
                grabCursor={true}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                  dynamicMainBullets: 3,
                }}
                autoplay={{
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }}
                breakpoints={{
                  0: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                  },
                  480: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 18,
                  },
                  1025: {
                    slidesPerView: 3,
                    spaceBetween: 22,
                  },
                }}
                className="success-story-swiper">
                {successStoryDummy.map((data, index) => (
                  <SwiperSlide
                    key={data.id ?? index}
                    className="success-story-slide">
                    {/* CLICKABLE LIQUID GLASS CARD */}

                    <button
                      type="button"
                      className="success-story-item"
                      aria-label={`Perbesar Success Story ${
                        data.name || `siswa ${index + 1}`
                      }`}
                      aria-haspopup="dialog"
                      aria-controls={dialogId}
                      onPointerDown={(event) => {
                        pointerRef.current = {
                          x: event.clientX,
                          y: event.clientY,
                          moved: false,
                        };
                      }}
                      onPointerMove={(event) => {
                        const distance = Math.hypot(
                          event.clientX - pointerRef.current.x,
                          event.clientY - pointerRef.current.y,
                        );

                        if (distance > 8) {
                          pointerRef.current.moved = true;
                        }
                      }}
                      onPointerCancel={() => {
                        pointerRef.current.moved = true;
                      }}
                      onClick={(event) => {
                        if (event.defaultPrevented) return;

                        // Mencegah popup terbuka ketika swipe.
                        if (event.detail !== 0 && pointerRef.current.moved) {
                          return;
                        }

                        openStory(data, event.currentTarget);
                      }}>
                      <span className="success-story-image-wrapper">
                        <img
                          src={data.link_image}
                          alt={getImageAlt(data)}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                        />
                      </span>

                      {/* ZOOM INDICATOR */}

                      <span className="success-story-zoom" aria-hidden="true">
                        <ZoomIn />
                      </span>
                    </button>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}

          {/* EMPTY STATE */}

          {totalItems === 0 && (
            <p className="success-story-empty">
              Belum ada Success Story yang tersedia.
            </p>
          )}

          {/* =============================================
              CAROUSEL CONTROLS
          ============================================== */}

          {totalItems > 0 && (
            <div className="success-story-controls">
              <div className="success-story-instruction">
                <ZoomIn aria-hidden="true" />

                <span>Klik gambar untuk memperbesar</span>
              </div>

              {canSlide && !reducedMotion && (
                <button
                  type="button"
                  className="success-story-autoplay-button"
                  aria-label={
                    isPaused
                      ? "Jalankan autoplay Success Story"
                      : "Jeda autoplay Success Story"
                  }
                  onClick={() => {
                    setIsPaused((previous) => !previous);
                  }}>
                  {isPaused ? (
                    <Play aria-hidden="true" />
                  ) : (
                    <Pause aria-hidden="true" />
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* ===================================================
          SUCCESS STORY LIQUID GLASS POPUP
      ==================================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="success-story-dialog"
        aria-label={`Success Story ${selectedStory?.name || "Matrix Tutoring"}`}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeStory();
          }
        }}>
        <div className="success-story-dialog-content">
          {/* POPUP HEADER */}

          <div className="success-story-dialog-header">
            <div className="success-story-dialog-title">
              <h3>Success Story</h3>

              <p>{selectedStory?.name || "Matrix Tutoring"}</p>
            </div>

            <button
              type="button"
              className="success-story-dialog-close"
              onClick={closeStory}
              aria-label="Tutup Success Story">
              <X aria-hidden="true" />
            </button>
          </div>

          {/* FULL SIZE IMAGE */}

          {selectedStory && (
            <div className="success-story-dialog-image-wrapper">
              <img
                src={selectedStory.link_image}
                alt={getImageAlt(selectedStory)}
                loading="eager"
                decoding="async"
                className="success-story-dialog-image"
              />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
};

export default SuccessStoryLesPrivate;
