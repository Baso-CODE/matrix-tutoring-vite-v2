import { ChevronDown, X, ZoomIn } from "lucide-react";
import { useEffect, useState } from "react";
import "./TestimoniOrtuSiswaV2.css";

const testimonialDummyData = [
  {
    id: 1,
    studentName: "Maria Christabel DS",
    parentName: "Ibu Angelina",
    grade: "8 SMP",
    image: "/images/testimoni-ortu-siswa/Ibu-Angelina.webp",
    alt: "Testimoni orang tua dan siswa Matrix Tutoring",
  },
  {
    id: 2,
    studentName: "Faheema Shafiqa N",
    parentName: "Ibu Fayyaza",
    grade: "SMP",
    image: "/images/testimoni-ortu-siswa/Ibu-Fayyaza.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Faheema Shafiqa N",
  },
  {
    id: 3,
    studentName: "Amahyra Khayra H",
    parentName: "Ibu Fidri",
    grade: "Fokus Les Privat SD",
    image: "/images/testimoni-ortu-siswa/Ibu-Fidri.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Amahyra Khayra H",
  },
  {
    id: 4,
    studentName: "Qiandra Putri G",
    parentName: "Ibu Indah",
    grade: "SD",
    image: "/images/testimoni-ortu-siswa/Ibu-Indah.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Qiandra Putri G",
  },
  {
    id: 5,
    studentName: "Umaar Faatih",
    parentName: "Ibu Indira Hapsari",
    grade: "11 SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Indira-Hapsari.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Umaar Faatih",
  },
  {
    id: 6,
    studentName: "Theon Lukmanjaya",
    parentName: "Ibu Mei",
    grade: "TK",
    image: "/images/testimoni-ortu-siswa/Ibu-Mei.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Theon Lukmanjaya",
  },
  {
    id: 7,
    studentName: "Clarissa Putri P",
    parentName: "Ibu Rima",
    grade: "Fokus Les Privat SD",
    image: "/images/testimoni-ortu-siswa/Ibu-Rima.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Clarissa Putri P",
  },
  {
    id: 8,
    studentName: "Karindyra Hanna Shezuka",
    parentName: "Ibu Titah",
    grade: "SMP",
    image: "/images/testimoni-ortu-siswa/Ibu-Titah.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Karindyra Hanna Shezuka",
  },
  {
    id: 9,
    studentName: "Raindra Alkazio Y",
    parentName: "Ibu Wahyuningrum",
    grade: "SMP",
    image: "/images/testimoni-ortu-siswa/Ibu-Wahyuningrum.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Raindra Alkazio Y",
  },
  {
    id: 10,
    studentName: "Hilarius Pieter",
    parentName: "Pak Slamet",
    grade: "SMP",
    image: "/images/testimoni-ortu-siswa/Pak-Selamet.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Hilarius Pieter",
  },

  {
    id: 11,
    studentName: "Fadhel",
    parentName: "Ibu Elis",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Elis.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Hilarius Pieter",
  },
  {
    id: 12,
    studentName: "Nadiah Firzanah",
    parentName: "Ibu Hari",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Hari.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Nadia Firhazanah",
  },
  {
    id: 13,
    studentName: "Muhammad Fathan A",
    parentName: "Ibu Hari",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Laely.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Muhammad Fathan A",
  },
  {
    id: 14,
    studentName: "Kaylean Adivia Z",
    parentName: "Ibu Octaviani",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Octaviani.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Kaylean Adivia Z",
  },
  {
    id: 15,
    studentName: "Ronaldian Alvarendra",
    parentName: "Ibu Peggy",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Peggy.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Ronaldian Alvarendra",
  },
  {
    id: 16,
    studentName: "Erlangga Silvano T",
    parentName: "Ibu Ulla",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Ulla.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Erlangga Silvano T",
  },
  {
    id: 17,
    studentName: "Sophie Alisya Q",
    parentName: "Pak Andika",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Andika.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Sophie Alisya Q",
  },
  {
    id: 18,
    studentName: "Huwallazi Anzala A",
    parentName: "Pak Sabil",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Sabil.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Huwallazi Anzala A",
  },
  {
    id: 19,
    studentName: "Thoriq Hamizan",
    parentName: "Ibu Zahara",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Zahara.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Thoriq Hamizan",
  },
  {
    id: 20,
    studentName: "Lalita Mutiara V A",
    parentName: "Pak Riyanto",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Riyanto.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Lalita Mutiara V A",
  },
  {
    id: 21,
    studentName: "Syaza Bunga Y",
    parentName: "Ibu Amie",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Amie.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Syaza Bunga Y",
  },
  {
    id: 22,
    studentName: "Siti Nur Azizah",
    parentName: "Ibu Anggi Pratiwi.webp",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Anggi-Pratiwi.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Siti Nur Azizah",
  },
  {
    id: 23,
    studentName: "Rehan Najib A",
    parentName: "Ibu-Ari-Mulyandari",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Ari-Mulyandari.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Rehan Najib A",
  },
  {
    id: 24,
    studentName: "Ganendra Rafa K",
    parentName: "Ibu Ayuningtyas",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Ayuningtyas.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Ganendra Rafa K",
  },
  {
    id: 25,
    studentName: "Ganendra Rafa K",
    parentName: "Ibu Dina Ratna",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Dina-Ratna.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Ganendra Rafa K",
  },
  {
    id: 26,
    studentName: "Sharesta Arabella",
    parentName: "Ibu Dina Ratna",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Dina-Ratna.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Sharesta Arabella",
  },
  {
    id: 27,
    studentName: "Stanley Franco",
    parentName: "Ibu Elisa",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Elisa.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Stanley Franco",
  },
  {
    id: 28,
    studentName: "Pricillia Anggun E P",
    parentName: "Ibu Feny",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Feny.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Pricillia Anggun E P",
  },
  {
    id: 29,
    studentName: "Hazlan Akhtar P",
    parentName: "Ibu-Fidyah-Oktavia",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Fidyah-Oktavia.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Hazlan Akhtar P",
  },
  {
    id: 30,
    studentName: "Raehan Renanta A",
    parentName: "Ibu-Firta",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Firta.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Raehan Renanta A",
  },
  {
    id: 31,
    studentName: "M. Raja AL Zamani",
    parentName: "Ibu-Fitri",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Fitri.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring M. Raja AL Zamani",
  },
  {
    id: 32,
    studentName: "Muhammad Mufid Afif",
    parentName: "Ibu-Hana",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Hana.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Muhammad Mufid Afif",
  },
  {
    id: 33,
    studentName: "Alifo Maiza F",
    parentName: "Ibu-Kartika-Dewi",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Kartika-Dewi.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Alifo Maiza F",
  },
  {
    id: 34,
    studentName: "Alifo Maiza F",
    parentName: "Ibu-Kartika-Dewi",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Kartika-Dewi.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Alifo Maiza F",
  },
  {
    id: 35,
    studentName: "Marsya Ramadhani E",
    parentName: "Ibu-Kartiningsih",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Kartiningsih.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Marsya Ramadhani E",
  },
  {
    id: 36,
    studentName: "Edbert Jaya W",
    parentName: "Ibu-Lismawati",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Lismawati.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Edbert Jaya W",
  },
  {
    id: 37,
    studentName: "Geofano Ilham Mahardhika",
    parentName: "Ibu-Natasha",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Natasha.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Geofano Ilham Mahardhika",
  },
  {
    id: 38,
    studentName: "Tirza Ranggadatu",
    parentName: "Ibu-Prisca",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Prisca.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Tirza Ranggadatu",
  },
  {
    id: 39,
    studentName: "Ibu Rani Les Privat Mengaji",
    parentName: "Ibu-Rani",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Rani.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Ibu Rani Les Privat Mengaji",
  },
  {
    id: 40,
    studentName: "Rivqa Michelle D",
    parentName: "Ibu-Ridha",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Ridha.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Rivqa Michelle D",
  },
  {
    id: 41,
    studentName: "Jerricho",
    parentName: "Ibu-Rusty",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Rusty.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Jerricho",
  },
  {
    id: 42,
    studentName: "Naila Shifa E",
    parentName: "Ibu-Shinta-Candra-Y",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Shinta-Candra-Y.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Naila Shifa E",
  },
  {
    id: 43,
    studentName: "Namira",
    parentName: "Ibu-Vonny",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Vonny.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Namira",
  },
  {
    id: 44,
    studentName: "Muhammad Adam",
    parentName: "Ibu-Widyastuti",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Widyastuti.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Muhammad Adam",
  },
  {
    id: 45,
    studentName: "Ruka Hanifa N",
    parentName: "Ibu-Yanarita",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Yanarita.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Ruka Hanifa N",
  },
  {
    id: 46,
    studentName: "Kanaya Azmi A",
    parentName: "Ibu-Yolana",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Yolana.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Kanaya Azmi A",
  },
  {
    id: 47,
    studentName: "Owen Gianozzy O T",
    parentName: "Ibu-Yulistama-Sebayang",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Ibu-Yulistama-Sebayang.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Owen Gianozzy O T",
  },
  {
    id: 48,
    studentName: "Nurcholis Zulfikarnaen",
    parentName: "Kak-Rinjani",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Kak-Rinjani.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Nurcholis Zulfikarnaen",
  },
  {
    id: 49,
    studentName: "Fabian Pratama",
    parentName: "Pak-Alamsya",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Alamsya.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Fabian Pratama",
  },
  {
    id: 50,
    studentName: "M Regan Farras",
    parentName: "Pak-Ari",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Ari.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring M Regan Farras",
  },
  {
    id: 51,
    studentName: "Shafa Pelangi P",
    parentName: "Shafa-Pelangi-P",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Shafa-Pelangi-P.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Shafa Pelangi P",
  },
  {
    id: 52,
    studentName: "Adelina Citra A",
    parentName: "Pak-Urip-Sadarwanto",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Urip-Sadarwanto.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Adelina Citra A",
  },
  {
    id: 53,
    studentName: "Anjani Kiranan P",
    parentName: "Pak-M-Idris",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-M-Idris.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Anjani Kiranan P",
  },
  {
    id: 54,
    studentName: "Devi Derianti",
    parentName: "Pak-Rudi-Susilo",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Rudi-Susilo.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Devi Derianti",
  },
  {
    id: 55,
    studentName: "Pak Bustomi",
    parentName: "Pak-Bustomi",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Pak-Bustomi.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Pak Bustomi",
  },
  {
    id: 56,
    studentName: "Kak Sulwani Husnah",
    parentName: "Kak-Sulwani-Husnah",
    grade: "SMA",
    image: "/images/testimoni-ortu-siswa/Kak-Sulwani-Husnah.webp",
    alt: "Testimoni orang tua siswa Matrix Tutoring Kak Sulwani Husnah",
  },
];

const DESKTOP_QUERY = "(min-width: 1024px)";

const getBatchSize = () =>
  typeof window !== "undefined" && window.matchMedia(DESKTOP_QUERY).matches
    ? 9
    : 8;

export default function TestimoniOrtuSiswaV2() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [batchSize, setBatchSize] = useState(getBatchSize);
  const [visiblePages, setVisiblePages] = useState(1);

  useEffect(() => {
    const media = window.matchMedia(DESKTOP_QUERY);
    const updateBatchSize = () => setBatchSize(media.matches ? 9 : 8);

    updateBatchSize();

    if (media.addEventListener) {
      media.addEventListener("change", updateBatchSize);
      return () => media.removeEventListener("change", updateBatchSize);
    }

    // Fallback untuk Safari versi lama.
    media.addListener(updateBatchSize);
    return () => media.removeListener(updateBatchSize);
  }, []);

  const totalItems = testimonialDummyData.length;
  const visibleCount = Math.min(visiblePages * batchSize, totalItems);
  const visibleItems = testimonialDummyData.slice(0, visibleCount);
  const hasMore = visibleCount < totalItems;

  const handleLoadMore = () => {
    setVisiblePages((previous) => previous + 1);
  };

  const handleShowLess = () => {
    setVisiblePages(1);
    document.getElementById("testimoni-ortu-siswa")?.scrollIntoView({
      block: "start",
      behavior: "auto",
    });
  };

  useEffect(() => {
    if (!selectedItem) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedItem(null);
      }
    };

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem]);

  return (
    <>
      <section id="testimoni-ortu-siswa" className="ortu-testimoni-v2-section">
        <div className="ortu-testimoni-v2-container">
          <div className="ortu-testimoni-v2-header">
            <span className="ortu-testimoni-v2-badge">Cerita Mereka</span>

            <h2 className="ortu-testimoni-v2-title">
              Testimoni Ortu & Siswa
              <span> Matrix Tutoring</span>
            </h2>

            <p className="ortu-testimoni-v2-description">
              Lihat cerita dan pengalaman orang tua serta siswa selama mengikuti
              pembelajaran bersama tutor Matrix Tutoring.
            </p>
          </div>

          <div id="ortu-testimoni-v2-grid" className="ortu-testimoni-v2-grid">
            {visibleItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="ortu-testimoni-v2-card"
                onClick={() => setSelectedItem(item)}
                aria-label={`Lihat testimoni ${item.studentName}`}>
                <div className="ortu-testimoni-v2-image-wrapper">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="ortu-testimoni-v2-image"
                  />

                  <div className="ortu-testimoni-v2-overlay">
                    <span className="ortu-testimoni-v2-zoom">
                      <ZoomIn />
                    </span>
                  </div>
                </div>

                <div className="ortu-testimoni-v2-info">
                  <p className="ortu-testimoni-v2-student">
                    {item.studentName}
                  </p>

                  <div className="ortu-testimoni-v2-meta">
                    <span className="ortu-testimoni-v2-parent">
                      {item.parentName}
                    </span>

                    <span className="ortu-testimoni-v2-grade">
                      {item.grade}
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="ortu-testimoni-v2-pagination">
            <p className="ortu-testimoni-v2-count" aria-live="polite">
              Menampilkan <strong>{visibleCount}</strong> dari {totalItems}{" "}
              testimoni
            </p>

            <div className="ortu-testimoni-v2-actions">
              {hasMore && (
                <button
                  type="button"
                  className="ortu-testimoni-v2-load-more"
                  aria-controls="ortu-testimoni-v2-grid"
                  onClick={handleLoadMore}>
                  <span>Lihat Testimoni Lainnya</span>
                  <ChevronDown aria-hidden="true" />
                </button>
              )}

              {visiblePages > 1 && (
                <button
                  type="button"
                  className="ortu-testimoni-v2-show-less"
                  aria-controls="ortu-testimoni-v2-grid"
                  onClick={handleShowLess}>
                  Tampilkan Lebih Sedikit
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {selectedItem && (
        <div
          className="ortu-testimoni-v2-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Testimoni ${selectedItem.studentName}`}
          onClick={() => setSelectedItem(null)}>
          <button
            type="button"
            className="ortu-testimoni-v2-close"
            aria-label="Tutup testimoni"
            onClick={() => setSelectedItem(null)}>
            <X />
          </button>

          <div
            className="ortu-testimoni-v2-lightbox-content"
            onClick={(event) => event.stopPropagation()}>
            <img
              src={selectedItem.image}
              alt={selectedItem.alt}
              className="ortu-testimoni-v2-lightbox-image"
            />
          </div>
        </div>
      )}
    </>
  );
}
