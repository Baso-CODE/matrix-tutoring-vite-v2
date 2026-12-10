import { useEffect, useId, useRef, useState } from "react";
import "swiper/css";
import "swiper/css/pagination";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { ChevronLeft, ChevronRight, Star, X, ZoomIn } from "lucide-react";
import "./MasterTeacherV2.css";

// Data Dummy Master Teacher
const dummyMasterTeacher = [
  {
    id: "5731d31c-7454-45a5-ad68-be72cbe24133",
    nama: "Amilatun Nasika",
    universitas: "ITB-AD",
    jurusan: "Manajemen",
    url_image:
      "/images/tutor/IMG07-03-2025_10-59-43-Kak-Amilatun-Nasika-S1-Manajemen-ITB.webp",
    MapelList: [{ title: "Manajemen" }, { title: "Ekonomi" }],
    Grades: [{ title: "SMA" }, { title: "UTBK" }],
  },
  {
    id: "6fcaf3e1-9efe-45f2-b8a3-1053ec1ae2cf",
    nama: "Dariatul Jannah",
    universitas: "IPB",
    jurusan: "Biologi",
    url_image:
      "/images/tutor/IMG12-03-2025_11-05-02-Kak-Dariatul-Janah-S1-Biologi-IPB.webp",
    MapelList: [{ title: "Biologi" }, { title: "IPA" }],
    Grades: [{ title: "SMP" }, { title: "SMA" }],
  },
  // {
  //   id: "7447fb47-c123-45fd-bb13-f4520b11d212",
  //   nama: "Aura Fathia",
  //   universitas: "IPB",
  //   jurusan: "KIMIA",
  //   url_image:
  //     "/images/tutor/IMG12-03-2025_11-07-20-Kak-Aura-Fathia-S1-Kimia-IPB.webp",
  //   MapelList: [{ title: "Kimia" }, { title: "IPA" }],
  //   Grades: [{ title: "SMA" }, { title: "UTBK" }],
  // },
  {
    id: "7a6a6ff7-0ec7-4733-8f03-c4093cff6579",
    nama: "Melinda Nur Pratiwi",
    universitas: "UI",
    jurusan: "Matematika",
    url_image:
      "/images/tutor/IMG13-03-2025_13-25-13-Kak-Melinda-Nur-Pratiwi-S1-Matematika-UI.webp",
    MapelList: [{ title: "Matematika" }],
    Grades: [{ title: "SD" }, { title: "SMP" }, { title: "SMA" }],
  },
  {
    id: "b43954c7-23c2-418f-a5fd-1e7d3555f860",
    nama: "Andri Lesmana",
    universitas: "IPB",
    jurusan: "Kimia",
    url_image:
      "/images/tutor/IMG12-03-2025_11-09-13-Kak-Andri-Lesmana-S1-Kimia-IPB-S2-Tek-Pendidikan-UIKA.webp",
    MapelList: [{ title: "Kimia" }, { title: "IPA" }],
    Grades: [{ title: "SMA" }, { title: "UTBK" }],
  },
  {
    id: "b61afb35-25c8-46a4-9742-bb0ea68f7d87",
    nama: "Sri Juwarsih",
    universitas: "IPB",
    jurusan: "Matematika",
    url_image:
      "/images/tutor/IMG13-03-2025_13-49-09-Kak-Sri-Juwarsih-S1-Matematika-IPB.webp",
    MapelList: [{ title: "Matematika" }],
    Grades: [{ title: "SMP" }, { title: "SMA" }],
  },
  {
    id: "d9402618-54d5-4145-979e-5e943d66f16e",
    nama: "Jung Nurshabah Natsir MB",
    universitas: "UIN Jakarta",
    jurusan: "S2 Ilmu Quran Tafsir",
    url_image:
      "/images/tutor/IMG13-03-2025_13-40-53-Kak-Jung-Nurshabah-Natsir-S1-UIN-Makassar-S2-Ilmu-Quran-Tafsir-UIN-Syarif-Hidayatullah-Jakarta.webp",
    MapelList: [{ title: "Agama Islam" }, { title: "Bahasa Arab" }],
    Grades: [{ title: "SD" }, { title: "SMP" }, { title: "SMA" }],
  },
  {
    id: "e98f72f9-a92e-4608-b1d0-ad410163eec2",
    nama: "Mohammad Misbakhusshudur",
    universitas: "S2 IPB",
    jurusan: "Fisika",
    url_image:
      "/images/tutor/IMG13-03-2025_13-45-45-Kak-Moh-Misbakhusshudur-S2-Fisika-IPB.webp",
    MapelList: [{ title: "Fisika" }],
    Grades: [{ title: "SMA" }, { title: "UTBK" }],
  },
  {
    id: "f652fb33-d771-4a0e-983e-b1d476b11c44",
    nama: "Kresno Dwi Poyono Atmojo Latifi",
    universitas: "UNJ",
    jurusan: "Teknologi Pendidikan",
    url_image:
      "/images/tutor/IMG13-03-2025_13-32-25-Kak-Kresno-Dwi-Poyono-Atmojo-Latifi-Tek-Pendidikan-UNJ.webp",
    MapelList: [{ title: "Tematik" }, { title: "Bahasa Indonesia" }],
    Grades: [{ title: "SD" }, { title: "SMP" }],
  },
  // {
  //   id: "f71ae992-a0fc-443a-8fb3-bc3f31d29409",
  //   nama: "Asih Partiwi",
  //   universitas: "IPB",
  //   jurusan: "Statistika",
  //   url_image:
  //     "/images/tutor/IMG12-03-2025_11-09-27-Kak-Asih-Pertiwi-S1-Jurusan-Statistika-IPB.webp",
  //   MapelList: [{ title: "Matematika" }, { title: "Statistika" }],
  //   Grades: [{ title: "SMA" }, { title: "UTBK" }],
  // },
  {
    id: "f7c1f234-858e-46fb-ade8-5ba99ab08e9c",
    nama: "Ulfa Fauziah",
    universitas: "UI",
    jurusan: "Matematika",
    url_image:
      "/images/tutor/IMG13-03-2025_13-26-10-Kak-Ulfah-Fauziah-S1-Matematika-UI.webp",
    MapelList: [{ title: "Matematika" }],
    Grades: [{ title: "SMP" }, { title: "SMA" }, { title: "UTBK" }],
  },
];

// Urutan terbaru ke terlama. Tambahkan poster bulan baru di awal array.
const bestTeachers = [
  {
    period: "November 2026",
    image: "/images/best-teacher/best-teacher-november.webp",
  },
  {
    period: "October 2026",
    image: "/images/best-teacher/best-teacher-october.webp",
  },
  {
    period: "September 2026",
    image: "/images/best-teacher/best-teacher-september.webp",
  },
  {
    period: "August 2026",
    image: "/images/best-teacher/best-teacher-august.webp",
  },
  { period: "July 2026", image: "/images/best-teacher/best-teacher-july.webp" },
  { period: "June 2026", image: "/images/best-teacher/best-teacher-june.webp" },
  { period: "May 2026", image: "/images/best-teacher/best-teacher-may.webp" },
  {
    period: "April 2026",
    image: "/images/best-teacher/best-teacher-april.webp",
  },
  {
    period: "March 2026",
    image: "/images/best-teacher/best-teacher-march.webp",
  },
];

const MasterTeacherV2 = ({ location }) => {
  const swiperRef = useRef(null);
  const awardSwiperRef = useRef(null);
  const dialogRef = useRef(null);
  const awardTriggerRef = useRef(null);
  const isSwiperHovered = useRef(false);
  const dialogId = useId();
  const [activeAwardIndex, setActiveAwardIndex] = useState(0);
  const [selectedAward, setSelectedAward] = useState(null);
  const isPosterOpen = selectedAward !== null;

  const openPoster = (award, trigger) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    awardTriggerRef.current = trigger;
    dialog.showModal();
    swiperRef.current?.swiper?.autoplay?.stop();
    setSelectedAward(award);
  };

  const closePoster = () => dialogRef.current?.close();

  const handleDialogClose = () => {
    setSelectedAward(null);
    const swiper = swiperRef.current?.swiper;
    if (!isSwiperHovered.current && swiper && !swiper.destroyed) {
      swiper.autoplay?.start();
    }
    awardTriggerRef.current?.focus({ preventScroll: true });
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) closePoster();
  };

  useEffect(() => {
    if (!isPosterOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isPosterOpen]);

  const handleMouseEnter = () => {
    isSwiperHovered.current = true;
    swiperRef.current?.swiper?.autoplay?.stop();
  };

  const handleMouseLeave = () => {
    isSwiperHovered.current = false;
    if (!dialogRef.current?.open) {
      swiperRef.current?.swiper?.autoplay?.start();
    }
  };

  const renderStars = (count = 5) => {
    return (
      <div
        className="rating-stars"
        aria-label={`Rating ${count} dari 5 bintang`}>
        {Array.from({ length: count }).map((_, i) => (
          <Star
            key={i}
            className="star-icon-master-teacher"
            fill="#FFC107"
            color="#FFC107"
            strokeWidth={1.5}
            size={22}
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
              <div className="best-teacher-heading-v2">
                <h3>Best Teacher of the Month</h3>
                <p>Apresiasi untuk guru terbaik Matrix Tutoring</p>
              </div>

              <Swiper
                ref={awardSwiperRef}
                modules={[A11y]}
                a11y={{
                  enabled: true,
                  containerMessage: "Carousel penghargaan Best Teacher",
                }}
                slidesPerView={1}
                spaceBetween={16}
                speed={350}
                rewind={bestTeachers.length > 1}
                allowTouchMove={bestTeachers.length > 1}
                grabCursor={bestTeachers.length > 1}
                watchOverflow
                onSlideChange={(swiper) =>
                  setActiveAwardIndex(swiper.activeIndex)
                }
                className="best-teacher-swiper-v2">
                {bestTeachers.map((award, index) => (
                  <SwiperSlide key={award.image}>
                    <div className="best-teacher-slide-inner-v2">
                      <button
                        type="button"
                        className="best-teacher-card-v2"
                        onClick={(event) =>
                          openPoster(award, event.currentTarget)
                        }
                        tabIndex={activeAwardIndex === index ? 0 : -1}
                        aria-label={`Perbesar poster Best Teacher ${award.period}`}
                        aria-haspopup="dialog"
                        aria-controls={dialogId}>
                        <img
                          src={award.image}
                          alt={`Poster Best Teacher of the Month ${award.period} - Matrix Tutoring`}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="best-teacher-image-v2"
                        />
                        <span
                          className="best-teacher-zoom-v2"
                          aria-hidden="true">
                          <ZoomIn />
                        </span>
                      </button>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              <div
                className="best-teacher-meta-v2"
                aria-live="polite"
                aria-atomic="true">
                <p>{bestTeachers[activeAwardIndex]?.period}</p>
                <span>
                  {activeAwardIndex + 1} / {bestTeachers.length}
                </span>
              </div>

              {bestTeachers.length > 1 && (
                <div className="best-teacher-controls-v2">
                  <button
                    type="button"
                    className="best-teacher-arrow-v2"
                    aria-label="Best Teacher sebelumnya"
                    onClick={() => awardSwiperRef.current?.swiper?.slidePrev()}>
                    <ChevronLeft aria-hidden="true" />
                  </button>
                  <div
                    className="best-teacher-dots-v2"
                    role="group"
                    aria-label="Pilih bulan penghargaan">
                    {bestTeachers.map((award, index) => (
                      <button
                        key={award.image}
                        type="button"
                        className={`best-teacher-dot-v2${activeAwardIndex === index ? " is-active" : ""}`}
                        aria-label={`Lihat penghargaan ${award.period}`}
                        aria-current={
                          activeAwardIndex === index ? "true" : undefined
                        }
                        onClick={() =>
                          awardSwiperRef.current?.swiper?.slideTo(index)
                        }>
                        <span aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="best-teacher-arrow-v2"
                    aria-label="Best Teacher berikutnya"
                    onClick={() => awardSwiperRef.current?.swiper?.slideNext()}>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </div>
              )}

              <p className="best-teacher-hint-v2">
                Geser atau klik panah untuk mengganti bulan.
              </p>
              <button
                type="button"
                className="best-teacher-detail-button-v2"
                onClick={(event) =>
                  openPoster(
                    bestTeachers[activeAwardIndex],
                    event.currentTarget,
                  )
                }
                aria-haspopup="dialog"
                aria-controls={dialogId}>
                <ZoomIn aria-hidden="true" />
                <span>Lihat Penghargaan</span>
              </button>
            </div>

            {/* =============================================
                MASTER TEACHER LAINNYA
            ============================================= */}

            <div className="master-teacher-divider-v2">
              <span />
              <p>Master Teacher Lainnya</p>
              <span />
            </div>

            {/* SWIPER */}

            <div
              className="container-master-teacher-v2"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}>
              <Swiper
                ref={swiperRef}
                loop={true}
                slidesPerView={1}
                spaceBetween={20}
                pagination={{
                  clickable: true,
                }}
                autoplay={{
                  delay: 2000,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay, Pagination]}
                className="mySwiper"
                breakpoints={{
                  320: {
                    slidesPerView: 1,
                    spaceBetween: 15,
                  },
                  640: {
                    slidesPerView: 2,
                    spaceBetween: 15,
                  },
                  1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                  },
                  1200: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                  },
                }}>
                {dummyMasterTeacher.map((tutor) => (
                  <SwiperSlide key={tutor.id}>
                    <div className="card-master-teacher-v2">
                      <div className="img-wrapper-master-teacher-v2">
                        <img
                          loading="lazy"
                          decoding="async"
                          src={tutor.url_image}
                          alt={`Foto ${tutor.nama}, tutor ${tutor.jurusan} ${
                            location ? `di ${location}` : "Indonesia"
                          }`}
                          className="img-card-master-teacher-v2"
                        />
                      </div>

                      <h3 className="nama-master-teacher-v2">{tutor.nama}</h3>

                      <p className="mapel-master-teacher-v2">
                        <strong>Tutor:</strong>{" "}
                        {tutor.MapelList?.length > 0
                          ? tutor.MapelList.map((mapel) => mapel.title).join(
                              ", ",
                            )
                          : "Tidak ada data mata pelajaran"}
                      </p>

                      <p className="program-master-teacher-v2">
                        <strong>Program:</strong>{" "}
                        {tutor.Grades?.length > 0
                          ? tutor.Grades.map((grade) => grade.title).join(", ")
                          : "Tidak ada data program"}
                      </p>

                      <div className="rating-container-v2">
                        {renderStars(5)}
                      </div>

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

      {/* =============================================
          BEST TEACHER POPUP
      ============================================= */}

      <dialog
        ref={dialogRef}
        id={dialogId}
        className="best-teacher-dialog-v2"
        aria-label={`Penghargaan Best Teacher ${selectedAward?.period ?? "Matrix Tutoring"}`}
        onClose={handleDialogClose}
        onClick={handleBackdropClick}>
        <div className="best-teacher-modal-content-v2">
          <div className="best-teacher-modal-header-v2">
            <span>Best Teacher • {selectedAward?.period}</span>

            <button
              type="button"
              className="best-teacher-modal-close-v2"
              onClick={closePoster}
              aria-label="Tutup penghargaan"
              autoFocus>
              <X aria-hidden="true" />
            </button>
          </div>

          {selectedAward && (
            <img
              src={selectedAward.image}
              alt={`Best Teacher of the Month ${selectedAward.period} - Matrix Tutoring`}
              className="best-teacher-modal-image-v2"
            />
          )}
        </div>
      </dialog>
    </>
  );
};

export default MasterTeacherV2;
