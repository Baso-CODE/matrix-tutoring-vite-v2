import { Star, X, ZoomIn } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";

import { tutorDummy } from "../../helper/DummyData/tutorDummy";
import "./MasterTeacherV2.css";

/* =========================================================
   BEST TEACHER OF THE MONTH
========================================================= */

const bestTeacher = {
  name: "Nurmala Fitriyani",
  period: "October 2026",
  image: "/images/best-teacher-october-2026.webp",
};

/* =========================================================
   LOCAL MASTER TEACHER DATA
========================================================= */

const dataTutor = tutorDummy.data;

const MasterTeacherV2 = ({ location }) => {
  const swiperRef = useRef(null);
  const dialogRef = useRef(null);
  const dialogId = useId();

  const [isPosterOpen, setIsPosterOpen] = useState(false);

  /* =======================================================
     BEST TEACHER POPUP
  ======================================================= */

  const openPoster = () => {
    const dialog = dialogRef.current;

    if (!dialog || dialog.open) return;

    dialog.showModal();
    setIsPosterOpen(true);
  };

  const closePoster = () => {
    dialogRef.current?.close();
  };

  const handleDialogClose = () => {
    setIsPosterOpen(false);
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      closePoster();
    }
  };

  /* =======================================================
     LOCK SCROLL & PAUSE SWIPER
  ======================================================= */

  useEffect(() => {
    if (!isPosterOpen) return;

    const previousOverflow = document.body.style.overflow;

    const autoplay = swiperRef.current?.swiper?.autoplay;
    const wasRunning = autoplay?.running;

    document.body.style.overflow = "hidden";

    autoplay?.stop();

    return () => {
      document.body.style.overflow = previousOverflow;

      if (wasRunning && !swiperRef.current?.swiper?.destroyed) {
        autoplay?.start();
      }
    };
  }, [isPosterOpen]);

  /* =======================================================
     RATING STARS
  ======================================================= */

  const renderStars = (count = 5) => {
    return (
      <div
        className="rating-stars"
        aria-label={`Rating ${count} dari 5 bintang`}>
        {Array.from({ length: count }, (_, index) => (
          <Star
            key={index}
            className="star-icon-master-teacher"
            fill="#FFC107"
            color="#FFC107"
            size={18}
            aria-hidden="true"
          />
        ))}
      </div>
    );
  };

  return (
    <>
      <section className="container-full-master-teacher-v2">
        <div className="container-all">
          <div className="superparent-container-master-teacher-v2">
            {/* HEADER */}
            <h2 className="title-master-teacher-v2">MASTER TEACHER</h2>

            <p className="child-title-master-teacher-v2">BERPENGALAMAN</p>

            {/* =============================================
                BEST TEACHER OF THE MONTH
            ============================================= */}

            <div className="best-teacher-highlight-v2">
              <button
                type="button"
                className="best-teacher-card-v2"
                onClick={openPoster}
                aria-label={`Lihat penghargaan ${bestTeacher.name}`}
                aria-haspopup="dialog"
                aria-controls={dialogId}>
                <img
                  src={bestTeacher.image}
                  alt={`Best Teacher of the Month ${bestTeacher.period} - ${bestTeacher.name} - Matrix Tutoring`}
                  loading="lazy"
                  decoding="async"
                  className="best-teacher-image-v2"
                />

                <span className="best-teacher-zoom-v2" aria-hidden="true">
                  <ZoomIn size={20} strokeWidth={2} />
                </span>
              </button>

              {/* LIQUID GLASS BUTTON */}
              <button
                type="button"
                className="best-teacher-detail-button-v2"
                onClick={openPoster}
                aria-haspopup="dialog"
                aria-controls={dialogId}>
                <ZoomIn size={17} aria-hidden="true" />

                <span>Lihat Penghargaan</span>
              </button>
            </div>

            {/* =============================================
                MASTER TEACHER DIVIDER
            ============================================= */}

            <div className="master-teacher-divider-v2">
              <span aria-hidden="true" />

              <h3>Master Teacher Lainnya</h3>

              <span aria-hidden="true" />
            </div>

            {/* =============================================
                MASTER TEACHER CAROUSEL
            ============================================= */}

            <div className="container-master-teacher-v2">
              <Swiper
                ref={swiperRef}
                loop={dataTutor.length > 4}
                slidesPerView={1}
                spaceBetween={10}
                pagination={{
                  clickable: true,
                }}
                autoplay={{
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }}
                modules={[Autoplay, Pagination]}
                className="mySwiper"
                breakpoints={{
                  0: {
                    slidesPerView: 1,
                    spaceBetween: 4,
                  },
                  768: {
                    slidesPerView: 2,
                    spaceBetween: 12,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 6,
                  },
                  1200: {
                    slidesPerView: 4,
                    spaceBetween: 10,
                  },
                }}>
                {dataTutor.map((tutor) => (
                  <SwiperSlide key={tutor.id}>
                    <div className="card-master-teacher-v2">
                      {/* TEACHER IMAGE */}
                      <img
                        loading="lazy"
                        decoding="async"
                        src={tutor.url_image}
                        alt={`Foto ${tutor.nama}, tutor berpengalaman di bidang ${tutor.jurusan}${
                          location ? ` di ${location}` : ""
                        } - Matrix Tutoring`}
                        className="img-card-master-teacher-v2"
                      />

                      {/* TEACHER NAME */}
                      <h3 className="nama-master-teacher-v2">{tutor.nama}</h3>

                      {/* SUBJECTS */}
                      <p className="mapel-master-teacher-v2">
                        Tutor:{" "}
                        {tutor.MapelList?.length > 0
                          ? tutor.MapelList.map((mapel) => mapel.title).join(
                              ", ",
                            )
                          : "Tidak ada data mata pelajaran"}
                      </p>

                      {/* PROGRAMS */}
                      <p className="program-master-teacher-v2">
                        Program:{" "}
                        {tutor.Grades?.length > 0
                          ? tutor.Grades.map((grade) => grade.title).join(", ")
                          : "Tidak ada data program"}
                      </p>

                      {/* RATING */}
                      <div className="rating-container-v2">
                        {renderStars(5)}
                      </div>

                      {/* UNIVERSITY */}
                      <p className="univ-jurusan-text">
                        {tutor.jurusan} - {tutor.universitas}
                      </p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      {/* ===============================================
          BEST TEACHER LIQUID GLASS POPUP
      =============================================== */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="best-teacher-dialog-v2"
        aria-label={`Penghargaan Best Teacher ${bestTeacher.name}`}
        onClose={handleDialogClose}
        onClick={handleBackdropClick}>
        <div className="best-teacher-modal-content-v2">
          {/* MODAL HEADER */}
          <div className="best-teacher-modal-header-v2">
            <span>Best Teacher of the Month</span>

            <button
              type="button"
              className="best-teacher-modal-close-v2"
              onClick={closePoster}
              aria-label="Tutup penghargaan"
              autoFocus>
              <X size={21} strokeWidth={2} />
            </button>
          </div>

          {/* MODAL IMAGE */}
          {isPosterOpen && (
            <img
              src={bestTeacher.image}
              alt={`Best Teacher of the Month ${bestTeacher.period} - ${bestTeacher.name}`}
              className="best-teacher-modal-image-v2"
            />
          )}
        </div>
      </dialog>
    </>
  );
};

export default MasterTeacherV2;
