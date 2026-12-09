import { Pause, Play, X, ZoomIn } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";

import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { getAllTestimoniSiswaOrangTua } from "../../helper/request/getAllTestimoniSiswaOrangTua";
import TestimoniCardOrtuSiswa from "./TestimoniCardOrtuSiswa";
import "./TestimoniOrtuSiswa.css";

const TestimoniOrtuSiswa = ({ location }) => {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const dialogId = useId();

  const pointerRef = useRef({
    x: 0,
    y: 0,
    moved: false,
  });

  const [dataTestimoniOrangTua, setDataTestimoniOrtu] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);

  const [swiper, setSwiper] = useState(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
  const [canSlide, setCanSlide] = useState(false);

  const [reducedMotion, setReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const isModalOpen = selectedItem !== null;

  /* =======================================================
     FETCH TESTIMONIAL DATA
  ======================================================= */

  useEffect(() => {
    let active = true;

    const fetchDataOrangTua = async () => {
      try {
        const response = await getAllTestimoniSiswaOrangTua();

        if (active) {
          setDataTestimoniOrtu(
            Array.isArray(response.data) ? response.data : [],
          );
        }
      } catch (error) {
        console.error("Error fetching testimonials:", error);
      }
    };

    fetchDataOrangTua();

    return () => {
      active = false;
    };
  }, []);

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

  const openTestimonial = (item, trigger) => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    triggerRef.current = trigger;

    if (swiper && !swiper.destroyed) {
      swiper.autoplay?.stop();
    }

    setSelectedItem(item);

    dialog.showModal();
  };

  const closeTestimonial = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setSelectedItem(null);

    triggerRef.current?.focus({
      preventScroll: true,
    });
  };

  /* =======================================================
     AUTOPLAY CONTROL
  ======================================================= */

  useEffect(() => {
    if (!swiper || swiper.destroyed) return;

    if (
      isModalOpen ||
      isPaused ||
      isHovered ||
      isKeyboardFocused ||
      reducedMotion ||
      !canSlide
    ) {
      swiper.autoplay?.stop();
    } else if (!swiper.autoplay?.running) {
      swiper.autoplay?.start();
    }
  }, [
    swiper,
    isModalOpen,
    isPaused,
    isHovered,
    isKeyboardFocused,
    reducedMotion,
    canSlide,
  ]);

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
     RENDER
  ======================================================= */

  return (
    <>
      <section className="container-all">
        <div className="testimonial-slider-ortu-siswa-container">
          {/* SECTION HEADER */}

          <h2 className="title-testimonial-orang-tua-siswa">
            Testimoni Orang Tua
          </h2>

          <p className="ortu-siswa-section-description">
            Kepuasan orang tua adalah prioritas kami. Simak transformasi yang
            dirasakan oleh siswa kami, diceritakan langsung dari sudut pandang
            orang tua. Temukan bagaimana dukungan dan sistem belajar kami telah
            membantu anak mereka mencapai potensi terbaiknya.
          </p>

          {/* =============================================
              TESTIMONIAL SWIPER
          ============================================== */}

          {dataTestimoniOrangTua.length > 0 && (
            <div
              className="ortu-siswa-swiper-wrapper"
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
                rewind={dataTestimoniOrangTua.length > 1}
                watchOverflow={true}
                preventClicks={true}
                preventClicksPropagation={true}
                grabCursor={true}
                speed={reducedMotion ? 0 : 550}
                autoplay={{
                  delay: 2800,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }}
                pagination={{
                  clickable: true,
                  dynamicBullets: true,
                  dynamicMainBullets: 3,
                }}
                slidesPerView={1}
                spaceBetween={15}
                breakpoints={{
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 18,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 24,
                  },
                }}
                className="ortu-siswa-testimonial-swiper">
                {dataTestimoniOrangTua.map((data, index) => (
                  <SwiperSlide
                    key={data.id ?? index}
                    className="ortu-siswa-testimonial-slide">
                    {/* =====================================
                        CLICKABLE TESTIMONIAL CARD
                    ====================================== */}

                    <div
                      className="ortu-siswa-clickable-card"
                      onPointerDown={(event) => {
                        setIsKeyboardFocused(false);
                        pointerRef.current = {
                          x: event.clientX,
                          y: event.clientY,
                          moved: false,
                        };
                      }}
                      onPointerMove={(event) => {
                        if (
                          Math.hypot(
                            event.clientX - pointerRef.current.x,
                            event.clientY - pointerRef.current.y,
                          ) > 8
                        ) {
                          pointerRef.current.moved = true;
                        }
                      }}
                      onPointerCancel={() => {
                        pointerRef.current.moved = true;
                      }}
                      onDragStart={(event) => event.preventDefault()}
                      onClick={(event) => {
                        if (event.defaultPrevented) return;
                        if (event.detail !== 0 && pointerRef.current.moved)
                          return;
                        const trigger = event.currentTarget.querySelector(
                          ".ortu-siswa-card-trigger",
                        );
                        openTestimonial(data, trigger);
                      }}>
                      <TestimoniCardOrtuSiswa data={data} location={location} />

                      <button
                        type="button"
                        className="ortu-siswa-card-trigger"
                        aria-label={`Lihat testimoni lengkap ${
                          data.name || `orang tua ${index + 1}`
                        }`}
                        aria-haspopup="dialog"
                        aria-controls={dialogId}
                        onFocus={(event) => {
                          setIsKeyboardFocused(
                            event.currentTarget.matches(":focus-visible"),
                          );
                        }}
                        onBlur={() => setIsKeyboardFocused(false)}>
                        <ZoomIn aria-hidden="true" />
                      </button>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          )}

          {/* =============================================
              CAROUSEL CONTROLS
          ============================================== */}

          {dataTestimoniOrangTua.length > 0 && (
            <div className="ortu-siswa-carousel-controls">
              <div className="ortu-siswa-carousel-instruction">
                <ZoomIn aria-hidden="true" />

                <span>Klik testimoni untuk melihat selengkapnya</span>
              </div>

              {canSlide && !reducedMotion && (
                <button
                  type="button"
                  className="ortu-siswa-autoplay-button"
                  aria-label={
                    isPaused
                      ? "Jalankan autoplay testimoni"
                      : "Jeda autoplay testimoni"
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
          TESTIMONIAL LIQUID GLASS POPUP
      ==================================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="ortu-siswa-testimonial-dialog"
        aria-label={`Testimoni ${selectedItem?.name || "Matrix Tutoring"}`}
        onClose={handleDialogClose}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeTestimonial();
          }
        }}>
        <div className="ortu-siswa-dialog-content">
          {/* POPUP HEADER */}

          <div className="ortu-siswa-dialog-header">
            <div className="ortu-siswa-dialog-title">
              <h3>Testimoni Orang Tua</h3>

              <p>Matrix Tutoring</p>
            </div>

            <button
              type="button"
              className="ortu-siswa-dialog-close"
              aria-label="Tutup testimoni"
              onClick={closeTestimonial}>
              <X aria-hidden="true" />
            </button>
          </div>

          {/* FULL TESTIMONIAL CARD */}

          {selectedItem && (
            <div className="ortu-siswa-dialog-card">
              <TestimoniCardOrtuSiswa data={selectedItem} location={location} />
            </div>
          )}
        </div>
      </dialog>
    </>
  );
};

export default TestimoniOrtuSiswa;
