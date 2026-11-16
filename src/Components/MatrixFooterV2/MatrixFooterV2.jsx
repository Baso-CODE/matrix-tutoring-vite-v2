import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Menus } from "../../helper/utils";
import "./MatrixFooterV2.css";

/* =========================================================
   CUSTOMER SERVICE
   Urutan awal: Syifa -> Dita -> Eka -> Linda
========================================================= */

const consultationContacts = [
  {
    name: "Ms. Syifa (Nasional)",
    phone: "08131971916",
    link: "https://api.whatsapp.com/send?phone=628131971916&text=Halo%20Ms.%20Syifa,%20saya%20tertarik%20dengan%20program%20Matrix%20Tutoring.%20Informasi%20dari%20website%20https://apps.bimbelmatrix.com/",
  },
  {
    name: "Ms. Dita (Nasional)",
    phone: "085817279118",
    link: "https://api.whatsapp.com/send?phone=6285817279118&text=Halo%20Ms.%20Dita,%20saya%20tertarik%20dengan%20program%20Matrix%20Tutoring.%20Informasi%20dari%20website%20https://apps.bimbelmatrix.com/",
  },
  {
    name: "Ms. Eka (Nasional)",
    phone: "087783999349",
    link: "https://api.whatsapp.com/send?phone=6287783999349&text=Halo%20Ms.%20Eka,%20saya%20tertarik%20dengan%20program%20Matrix%20Tutoring.%20Informasi%20dari%20website%20https://apps.bimbelmatrix.com/",
  },
  {
    name: "Ms. Linda (Internasional)",
    phone: "085747281466",
    link: "https://api.whatsapp.com/send?phone=6285747281466&text=Halo%20Ms.%20Linda,%20saya%20tertarik%20dengan%20program%20Matrix%20Tutoring.%20Informasi%20dari%20website%20https://apps.bimbelmatrix.com/",
  },
];

const studentCountries = [
  "Indonesia",
  "Australia",
  "Singapore",
  "South Korea",
  "Japan",
  "Taiwan",
  "India",
  "Pakistan",
  "Yaman",
  "Malaysia",
  "Senegal",
  "South Africa",
  "Nepal",
  "Uzbekistan",
  "Russia",
  "Italy",
  "Germany",
  "USA",
];

/* =========================================================
   ROTATION CONFIG
========================================================= */

const ROTATION_START_HOUR_WIB = 13;
const ONE_HOUR_MS = 60 * 60 * 1000;

/*
  Ambil jam berdasarkan Asia/Jakarta.

  Tidak bergantung pada timezone pengunjung.
*/
function getCurrentHourWIB() {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    hourCycle: "h23",
  });

  return Number(formatter.format(new Date()));
}

/*
  13 WIB = step 0
  14 WIB = step 1
  15 WIB = step 2
  16 WIB = step 3
  17 WIB = step 0
*/
function getRotationStep() {
  const currentHour = getCurrentHourWIB();

  return (
    (((currentHour - ROTATION_START_HOUR_WIB) % consultationContacts.length) +
      consultationContacts.length) %
    consultationContacts.length
  );
}

/*
  Geser urutan ke kanan:

  [Syifa, Dita, Eka, Linda]
  menjadi
  [Linda, Syifa, Dita, Eka]
*/
function rotateContacts(contacts, step) {
  const shift = step % contacts.length;

  if (shift === 0) {
    return [...contacts];
  }

  return [...contacts.slice(-shift), ...contacts.slice(0, -shift)];
}

/* =========================================================
   FOOTER COMPONENT
========================================================= */

const MatrixFooterV2 = () => {
  const currentYear = new Date().getFullYear();

  const [rotationStep, setRotationStep] = useState(() => getRotationStep());

  /* =====================================================
     AUTO ROTATE EVERY HOUR
  ===================================================== */

  useEffect(() => {
    let timeoutId;

    const syncRotation = () => {
      setRotationStep(getRotationStep());

      // Jadwalkan tepat setelah pergantian jam.
      const currentTime = Date.now();

      const timeUntilNextHour = ONE_HOUR_MS - (currentTime % ONE_HOUR_MS);

      timeoutId = window.setTimeout(syncRotation, timeUntilNextHour + 100);
    };

    // Sinkronisasi ketika halaman dibuka.
    syncRotation();

    // Sinkronisasi ketika pengguna kembali ke tab.
    const handleVisibilityChange = () => {
      if (!document.hidden) {
        window.clearTimeout(timeoutId);
        syncRotation();
      }
    };

    window.addEventListener("focus", handleVisibilityChange);

    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      window.clearTimeout(timeoutId);

      window.removeEventListener("focus", handleVisibilityChange);

      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  /* =====================================================
     ROTATED CONTACT LIST
  ===================================================== */

  const rotatedContacts = rotateContacts(consultationContacts, rotationStep);

  // CTA utama mengikuti kontak urutan pertama.
  const activeContact = rotatedContacts[0];

  return (
    <footer className="footer-container-matrix-v2">
      <div className="footer-content-matrix-v2">
        {/* KOLOM 1: BRAND */}
        <div className="brand-info-footer-v2">
          <img
            loading="eager"
            src="/images/logo-matrix-putih.webp"
            alt="Matrix Group Logo"
            className="logo-footer-v2"
          />

          <h3 className="tagline-footer-v2">
            MATRIX TUTORING - Les ONLINE & Guru ke Rumah
          </h3>

          <p className="address-text-footer-v2">
            Jl. Akses UI No.165, Tugu, Kec. Cimanggis, Kota Depok, Jawa Barat
            16421
          </p>

          <p className="description-footer-v2">
            Matrix Tutoring adalah lembaga penyedia layanan les privat
            profesional yang siap mendampingi siswa dari berbagai jenjang dan
            kebutuhan belajar, mulai dari TK, SD, SMP, SMA, hingga persiapan
            ujian seperti TKA, OSN, UTBK SNBT, SIMAK UI, IUP, UM, CPNS, TNI,
            POLRI, LPDP, IELTS, TOEFL, serta pendampingan belajar untuk
            Mahasiswa dan karyawan.
            <br />
            <br />
            Kami menawarkan Program Les Privat Offline (guru privat datang ke
            rumah) dan Les Privat Online interaktif, dengan tutor berpengalaman
            sesuai bidang keahliannya. Proses pembelajaran dirancang
            personalize, menyesuaikan gaya belajar, target, dan kurikulum yang
            digunakan di sekolah atau kebutuhan spesifik siswa.
            <br />
            <br />
            Dengan metode yang terarah, materi yang relevan, dan tutor yang
            berkualitas, Matrix Tutoring berkomitmen memberikan pengalaman
            belajar yang efektif, nyaman, dan berorientasi pada hasil.
          </p>
        </div>

        <br />
        <br />

        <div className="grid-container-footer-matrix-v2">
          {/* KOLOM 2: CONTACT US */}
          <div className="contact-info-footer-v2">
            <h3 className="section-title-footer-v2">CONTACT US</h3>

            <div className="contact-details-footer-v2">
              <p>
                <strong>Office Address:</strong>
                <br />
                Jl. Akses UI No.165, Tugu, Kec. Cimanggis, Kota Depok, Jawa
                Barat 16421
              </p>

              <br />

              <p>
                <strong>Time to Visit Us:</strong>
                <br />
                10.00 – 16.00 WIB Senin s.d Jumat
                <br />
                10.00 – 12.00 WIB Sabtu
              </p>

              <br />

              <p>
                <strong>Customer Service (Admin):</strong>
              </p>

              {/* LIST KONTAK ROTASI OTOMATIS */}
              <ul className="customer-service-list-footer-v2">
                {rotatedContacts.map((contact) => (
                  <li key={contact.phone}>
                    <a
                      href={contact.link}
                      target="_blank"
                      rel="noopener noreferrer">
                      - {contact.name}: {contact.phone}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="social-icons-footer-v2">
              <a
                href="https://www.instagram.com/matrixtutoring.id/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Matrix Tutoring">
                <img
                  src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/ic-ig.svg?convert=webp"
                  alt="Instagram"
                  loading="lazy"
                />
              </a>

              <a
                href="https://www.tiktok.com/@lesprivatmatrix.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Matrix Tutoring">
                <img
                  src="https://cdn-web-2.ruangguru.com/landing-pages/assets/hs/1%20Homepage%20RG/Optimize%20V2/tiktok-ic-white-40.svg?convert=webp"
                  alt="TikTok"
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          {/* KOLOM 3: OUR PROGRAM */}
          <div className="our-program-footer-v2">
            <h3 className="section-title-footer-v2">OUR PROGRAM</h3>

            <ul className="navigation-links-footer-v2">
              {Menus.map((item) => {
                if (item.name !== "Program") {
                  return (
                    <li key={item.name}>
                      <Link to={item.link || "/"}>- {item.name}</Link>
                    </li>
                  );
                }

                return (item.subMenu || []).map((subItem) => (
                  <li key={subItem.name}>
                    <Link to={subItem.link}>- {subItem.name}</Link>
                  </li>
                ));
              })}
            </ul>
          </div>

          {/* KOLOM 4: COUNTRIES */}
          <div className="students-section-footer-v2">
            <h3 className="section-title-footer-v2">OUR STUDENTS ARE FROM</h3>

            <ul className="students-list-footer-v2">
              {studentCountries.map((country) => (
                <li key={country}>- {country}</li>
              ))}
            </ul>
          </div>

          {/* KOLOM 5: WHATSAPP CTA */}
          <div className="students-section-footer-v2">
            <div className="cta-section-footer-v2">
              <h3 className="section-title-footer-v2-wa">
                CLICK TO CHAT WHATSAPP
              </h3>

              <a
                href={activeContact.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Chat WhatsApp dengan ${activeContact.name}`}>
                <img
                  loading="lazy"
                  src="/images/whatsapp_footer.webp"
                  alt={`Klik Untuk Pesan Melalui WhatsApp (${activeContact.name})`}
                  className="whatsapp-cta-image-v2"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      <p className="footer-copyright-matrix-v2">
        &copy; {currentYear} MATRIX. All Rights Reserved.
      </p>
    </footer>
  );
};

export default MatrixFooterV2;
