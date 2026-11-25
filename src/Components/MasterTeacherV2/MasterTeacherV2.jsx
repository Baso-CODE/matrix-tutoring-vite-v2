import { Star } from "lucide-react";
import { Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/pagination";
import { tutorDummy } from "../../helper/DummyData/tutorDummy";
import "./MasterTeacherV2.css";

/* =========================================================
   LOCAL MASTER TEACHER DATA
========================================================= */

const dataTutor = tutorDummy.data;

const MasterTeacherV2 = ({ location }) => {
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
    <div className="container-full-master-teacher-v2">
      <div className="container-all">
        <div className="superparent-container-master-teacher-v2">
          {/* HEADER */}
          <h2 className="title-master-teacher-v2">MASTER TEACHER</h2>

          <p className="child-title-master-teacher-v2">BERPENGALAMAN</p>

          {/* MASTER TEACHER CAROUSEL */}
          <div className="container-master-teacher-v2">
            <Swiper
              loop={dataTutor.length > 4}
              slidesPerView={4}
              spaceBetween={10}
              pagination={{
                clickable: true,
              }}
              autoplay={{
                delay: 1000,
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
                        ? tutor.MapelList.map((mapel) => mapel.title).join(", ")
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
                    <div className="rating-container-v2">{renderStars(5)}</div>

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
    </div>
  );
};

export default MasterTeacherV2;
