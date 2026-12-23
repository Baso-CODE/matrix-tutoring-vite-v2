import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import AsalSekolahSiswaEdumatrix from "../../../Components/AsalSekolahSiswa/AsalSekolahSiswa";
import AccordionFAQ from "../../../Components/FAQ/AccordionFAQ";
import FiturProgramNew from "../../../Components/FiturProgramNew/FiturProgramNew";
import GaleriKegiatanBelajar from "../../../Components/GaleriKegiatanBelajar/GaleriKegiatanBelajar";
import HowToOrder from "../../../Components/HowToOrder/HowToOrder";
import MasterTeacherV2 from "../../../Components/MasterTeacherV2/MasterTeacherV2";
import MatrixSubjects from "../../../Components/MatrixFeatures/MatrixSubjects";
import WhyMatrixFeatures from "../../../Components/MatrixFeatures/WhyMatrixFeatures";
import OnlineLesOptions from "../../../Components/OnlineLesOption/OnlineLesOption";
import ProgramBelajarLesPrivat from "../../../Components/ProgramBelajarLesPrivate/ProgramBelajarLesPrivate";
import ProgramLesPrivatV2 from "../../../Components/ProgramLesPrivatNew/ProgramLesPrivatV2 ";
import PilihanProgram from "../../../Components/ProgramOptions/PilihanProgram";
import EmbrelaSlider from "../../../Components/SlideTop/EmbrelaSlider";
import SuccessStoryLesPrivate from "../../../Components/SuccesStoryLesPrivate/SuccesStoryLesPrivate";
import TestimonialSiswa from "../../../Components/TestimonialSiswa/TestimonialSiswa";
import TestimoniOrtuSiswa from "../../../Components/TestimoniOrtuSiswa/TestimoniOrtuSiswa";
import TestimoniOrtuSiswaV2 from "../../../Components/TestimoniOrtuSiswa/TestimoniOrtuSiswaV2";
import { getAllKotaKabupatenBySlug } from "../../../helper/request/getAllKotaKabupatenBySlug";
import CTABottomHome from "../../../Home/CTABottomHome/CTABottomHome";
import PromoHomepage from "../../../Home/PromoHomepage/PromoHomepage";
import { getHeroData } from "../../../utils/getHeroData";
import HeroLesPrivate from "../../components/HeroLesPrrivate/HeroLesPrivate";
import TableOfContents from "../../components/TableOfContent";
import ImpactStatistics from "../../LesPrivateMahasiswa/components/ImpactStatistics/ImpactStatistics";
import TestimoniWaSNBT from "../../LesPrivateSBMPTN/components/TestimoniWaSNBT/TestimoniWaSNBT";
import LesprivatKota from "../../LesPrivateTK/components/LesprivatKota/LesprivatKota";
import ProfileMatrixTutoring from "../../LesPrivateTK/components/ProfileMatrixTutoring/ProfileMatrixTutoring";
import TutorLesprivatMatrix from "../../LesPrivateTK/components/TutorLesprivatMatrix/TutorLesprivatMatrix";
import BenefitOfTKA from "../components/BenefitOfTKA/BenefitOfTKA";
import FokusLesPrivateTKA from "../components/FokusLesPrivateTKA/FokusLesPrivateTKA";
import FokusPersiapanTKA from "../components/FokusPersiapanTKA/FokusPersiapanTKA";
import InformasiSeputarTKA from "../components/InformasiSeputarTKA/InformasiSeputarTKA";
import KegunaanTestTKA from "../components/KegunaanTestTKA/KegunaanTestTKA";
import LesPrivateTKAHeader from "../components/LesPrivateTKAHeader";
import MataPelajaranTKATable from "../components/MataPelajaranTKATable/MataPelajaranTKATable";
import ProgramLesPrivatTKA from "../components/ProgramLesPrivatTKA/ProgramLesPrivatTKA";
import SistemBelajarTKA from "../components/SistemBelajarTKA/SistemBelajarTKA";
import TKAFlow from "../components/TKAFlow/TKAFlow";
import TKAPillarsShowcase from "../components/TKAPillarsShowcase/TKAPillarsShowcase";
import { jsonEscape } from "../../../helper/security/jsonLd";

const items = [
  {
    text: "Les Privat TKA (Tes Kemampuan Akademik)",
    href: "#les-privat-ksm",
    subItems: [
      {
        text: "Perubahan dalam Dunia Pendidikan di Indonesia",
        href: "#perubahan-dunia-pendidikan",
      },
      {
        text: "Bagian dari Asesmen Nasional",
        href: "#bagian-dari-asesmen-nasional",
      },
      {
        text: "Tujuan dari TKA dan Manfaatnya",
        href: "#tujuan-dari-tka",
      },
    ],
  },
  {
    text: "Pilar Persiapan TKA Matrix Tutoring",
    href: "#tka-pillars-showcase",
  },
  {
    text: "Manfaat Menguasai TKA",
    href: "#benefit-of-tka",
  },
  {
    text: "Pengajar Les Private SD",
    href: "#pengajar-les-private",
  },
  {
    text: "Fitur Program Les Private SD",
    href: "#fitur-program-les-private",
  },
  {
    text: "Pilihan Program Les Private Online/Offline SD",
    href: "#pilihan-program-les-private",
  },
  {
    text: "Program Les Private Matrix",
    href: "#program-les-private-matrix-tutoring",
  },
  {
    text: "Saat Ini, Matrix Juga Melayani Les Privat Online",
    href: "#matrix-juga-melayani-les-privat-online",
  },
  {
    text: "Asal Sekolah Siswa Matrix Tutoring les Private",
    href: "#asal-sekolah-siswa-matrix-tutoring-private",
  },
];
const LesPrivateTKAKabupaten = () => {
  const [kabupaten, setKabupaten] = useState({});
  const [heroData, setHeroData] = useState(null);

  const { slug } = useParams();
  const kabupatenSlug = slug;

  const formatSlugToName = (slug) => {
    return slug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ");
  };

  const nameCountry =
    kabupaten?.kota_kabupaten || formatSlugToName(kabupatenSlug);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const responseKabupaten =
          await getAllKotaKabupatenBySlug(kabupatenSlug);
        setKabupaten(responseKabupaten.data);

        const getHero = await getHeroData("AKM", "kabupaten");
        setHeroData(getHero);
      } catch (error) {
        console.error("Failed to fetch kabupaten data:", error);
        setKabupaten({
          kota_kabupaten: kabupatenSlug
            .split("-")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" "),
        });
        setHeroData({
          heading: `Les Privat TKA di [LOKASI] - Persiapan Tes Kemampuan Akademik dengan Pendekatan Terstruktur`,
          image:
            "https://lesprivat.bimbelmatrix.com/images/DSIKON_BULANAN.webp",
        });
      }
    };

    fetchData();
  }, [kabupatenSlug]);

  let displayedHeading = heroData?.heading;
  if (displayedHeading && nameCountry) {
    displayedHeading = displayedHeading.replace("[LOKASI]", nameCountry);
  } else if (!displayedHeading) {
    displayedHeading = `Les Privat TKA di ${nameCountry} - Persiapan Tes Kemampuan Akademik dengan Pendekatan Terstruktur`;
  }

  const heroImageSrc =
    heroData?.image ||
    "https://lesprivat.bimbelmatrix.com/images/DSIKON_BULANAN.webp";

  const baseUrl = "https://lesprivat.bimbelmatrix.com";
  const canonicalUrl = `${baseUrl}/bimbel-tka-tes-kemampuan-akademik/kabupaten/${kabupatenSlug}`;

  // 🎯 SEO Meta Tags — versi Kabupaten
  const pageTitle = `🏆 Les Privat TKA di Kabupaten ${nameCountry} - Program Intensif & Strategi Juara | Matrix Tutoring`;

  const descriptionContent = `Raih hasil maksimal di TKA (Tes Kemampuan Akademik) bersama Matrix Tutoring di Kabupaten ${nameCountry}. Program bimbingan intensif dengan guru profesional, latihan soal lengkap, dan strategi juara untuk menghadapi ujian dengan percaya diri.`;

  const ogTitle = `🏆 Les Privat TKA di Kabupaten ${nameCountry} - Program Intensif & Strategi Juara | Matrix Tutoring`;
  const ogDescription = `Tingkatkan skor TKA (Tes Kemampuan Akademik) Anda bersama Matrix Tutoring di Kabupaten ${nameCountry}. Belajar fokus, terarah, dan didampingi tutor berpengalaman.`;

  const twitterTitle = `🏆 Les Privat TKA di Kabupaten ${nameCountry} | Matrix Tutoring`;
  const twitterDescription = `Les Privat TKA (Tes Kemampuan Akademik) terbaik di Kabupaten ${nameCountry}. Dapatkan bimbingan intensif, latihan soal, dan strategi sukses dari tutor profesional Matrix Tutoring.`;

  const ogImage =
    "https://lesprivat.bimbelmatrix.com/images/whatsapp_footer.webp";
  const ogImageAlt = `Les Privat TKA Tes Kemampuan Akademik ${nameCountry} Matrix Tutoring`;

  const keywords = [
    `Les Privat TKA ${nameCountry}`,
    `Tes Kemampuan Akademik ${nameCountry}`,
    `Bimbel TKA ${nameCountry}`,
    `Guru Privat TKA ${nameCountry}`,
    `Persiapan TKA ${nameCountry}`,
    `Soal TKA ${nameCountry}`,
    `Strategi TKA ${nameCountry}`,
    `Materi TKA ${nameCountry}`,
    `TKA SD ${nameCountry}`,
    `TKA SMP ${nameCountry}`,
    `TKA SMA ${nameCountry}`,
    `Literasi Membaca TKA ${nameCountry}`,
    `Numerasi TKA ${nameCountry}`,
    `Matrix Tutoring TKA ${nameCountry}`,
    `Les Privat Matrix TKA ${nameCountry}`,
    `Les Privat TKA Online ${nameCountry}`,
    `Les Privat TKA Offline ${nameCountry}`,
    `Kursus TKA ${nameCountry}`,
    `Bimbingan TKA ${nameCountry}`,
    kabupatenSlug.replace(/-/g, " ").toLowerCase(),
  ];

  return (
    <React.Fragment>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{pageTitle}</title>
        <meta
          name="robots"
          content="index, follow, max-snippet:-1, max-video-preview:-1, max-image-preview:large"
        />
        <meta name="description" content={descriptionContent} />
        <meta name="keywords" content={keywords.join(", ")} />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph Meta Tags */}
        <meta property="og:locale" content="id_ID" />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={ogTitle} />
        <meta property="og:description" content={ogDescription} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:site_name" content="Matrix Tutoring" />
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:secure_url" content={ogImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={ogImageAlt} />
        <meta property="og:image:type" content="image/webp" />
        {keywords.map((tag) => (
          <meta key={tag} property="og:article:tag" content={tag} />
        ))}
        <meta property="article:section" content="Les Privat AKM" />

        {/* Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={twitterTitle} />
        <meta name="twitter:description" content={twitterDescription} />
        <meta name="twitter:image" content={ogImage} />
        <meta name="twitter:site" content="@matrix_tutoring" />
        <meta name="twitter:creator" content="@matrix_tutoring" />

        {/* Schema Markup (JSON-LD) - BreadcrumbList */}
        <script type="application/ld+json">
          {`
            {
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "BreadcrumbList",
                  "@id": "${jsonEscape(canonicalUrl)}#breadcrumb",
                  "itemListElement": [
                    {
                      "@type": "ListItem",
                      "position": "1",
                      "item": {
                        "@id": "${baseUrl}",
                        "name": "Home"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "2",
                      "item": {
                        "@id": "${baseUrl}/les-privat-tka-asesmen-kompetensi-minimum",
                        "name": "Les Privat AKM"
                      }
                    },
                    {
                      "@type": "ListItem",
                      "position": "3",
                      "item": {
                        "@id": "${jsonEscape(canonicalUrl)}",
                        "name": "${jsonEscape(pageTitle.replace(/<\/?[^>]+(>|$)/g, ""))}"
                      }
                    }
                  ]
                },
             {
              "@context": "https://schema.org",
              "@type": "EducationalOrganization",
              "name": "Matrix Tutoring",
              "description": "Les Privat dan Bimbel TKA (Tes Kemampuan Akademik) terbaik di Kabupaten ${jsonEscape(nameCountry)}. Belajar bersama tutor berpengalaman dengan program intensif dan latihan soal untuk hasil maksimal.",
              "url": "https://lesprivat.bimbelmatrix.com/bimbel-tka-tes-kemampuan-akademik/kabupaten/${jsonEscape(nameCountry)}",
              "areaServed": "Kabupaten ${jsonEscape(nameCountry)}",
              "sameAs": [
              "https://www.instagram.com/matrixtutoring.id",
              "https://www.tiktok.com/@lesprivatmatrix.com",
              "https://www.facebook.com/matrixtutoring"
                 ],

              "brand": {
              "@type": "Brand",
              "name": "Matrix Tutoring",
                  "logo": "https://lesprivat.bimbelmatrix.com/images/whatsapp_footer.webp"
               },
              "contactPoint": {
              "@type": "ContactPoint",
              "telephone": "+62-857-4728-1466",
              "contactType": "Customer Service",
              "areaServed": "ID",
              "availableLanguage": ["Indonesian", "English"]
                 },
              "keywords": "les privat TKA Kabupaten ${jsonEscape(nameCountry)}, bimbel TKA Terbaik Kabupaten ${jsonEscape(nameCountry)}, les persiapan UTBK Kabupaten ${jsonEscape(nameCountry)}, guru datang ke rumah TKA, les TKA online Kabupaten ${jsonEscape(nameCountry)}, bimbingan belajar masuk PTN"
              },

            {
              "@type": "WebPage",
              "@id": "${jsonEscape(canonicalUrl)}#webpage",
              "url": "${jsonEscape(canonicalUrl)}",
              "name": "Les Privat TKA Kabupaten ${jsonEscape(nameCountry)} | Matrix Tutoring",
              "inLanguage": "id-ID",
              "description": "Matrix Tutoring menghadirkan Les Privat TKA (Tes Kemampuan Akademik) terbaik di Kabupaten ${jsonEscape(nameCountry)}. Fokus pada penguasaan materi TKA dan strategi mengerjakan soal untuk lolos UTBK/SNBT.",
              "isPartOf": { "@id": "${baseUrl}" },
              "about": { "@id": "${jsonEscape(canonicalUrl)}#organization" },
              "mainEntity": {
              "@type": "Service",
              "name": "Les Privat TKA di Kabupaten ${jsonEscape(nameCountry)}",
              "provider": { "@id": "${jsonEscape(canonicalUrl)}#organization" },
              "serviceType": "Les Privat TKA",
              "areaServed": "Kabupaten ${jsonEscape(nameCountry)}",
              "offers": {
              "@type": "Offer",
              "priceCurrency": "IDR",
              "availability": "https://schema.org/InStock",
              "url": "${jsonEscape(canonicalUrl)}"
                }
              }
            },

            {
              "@type": "FAQPage",
              "@id": "${jsonEscape(canonicalUrl)}#faq",
              "mainEntity": [
               {
               "@type": "Question",
               "name": "Apakah Matrix Tutoring menyediakan guru datang ke rumah di Kabupaten ${jsonEscape(nameCountry)} untuk persiapan TKA?",
               "acceptedAnswer": {
                "@type": "Answer",
                "text": "Ya, Matrix Tutoring menyediakan guru privat yang dapat datang langsung ke rumah siswa di Kabupaten ${jsonEscape(nameCountry)} untuk fokus pada materi TKA. Jadwal bisa disesuaikan dengan kebutuhan persiapan UTBK/SNBT siswa."
                  }
                },
               {
                 "@type": "Question",
                 "name": "Apakah tersedia les privat online untuk TKA di Kabupaten ${jsonEscape(nameCountry)}?",
                 "acceptedAnswer": {
                 "@type": "Answer",
                 "text": "Tentu. Matrix Tutoring menyediakan layanan les privat TKA secara online dengan guru profesional dan sistem belajar interaktif, cocok untuk yang ingin fokus pada materi Tes Kemampuan Akademik."
                  }
                },
               {
                "@type": "Question",
                "name": "Materi apa saja yang diajarkan dalam program TKA Matrix Tutoring?",
                "acceptedAnswer": {
                "@type": "Answer",
                "text": "Program TKA Matrix Tutoring mencakup semua materi yang diujikan dalam Tes Kemampuan Akademik UTBK/SNBT, seperti Matematika, Saintek (Fisika, Kimia, Biologi), dan Soshum (Sejarah, Geografi, Ekonomi, Sosiologi) sesuai pilihan siswa."
              }
            }
          ]
        }
      ]
     }
        `}
        </script>
      </Helmet>

      <HeroLesPrivate
        nameCountry={nameCountry}
        images={heroImageSrc}
        heading={displayedHeading}
        desc={heroData?.description}
        location={nameCountry}
      />
      <ImpactStatistics />
      <EmbrelaSlider location={nameCountry} />
      <TableOfContents title="Table of Contents" items={items} />
      <LesPrivateTKAHeader location={nameCountry} />
      <FokusPersiapanTKA />
      <InformasiSeputarTKA />
      <MataPelajaranTKATable />
      <KegunaanTestTKA />
      <ProgramLesPrivatTKA />
      <FokusLesPrivateTKA />
      <SistemBelajarTKA />
      <TestimoniWaSNBT />
      <ProfileMatrixTutoring title={"TKA Terbaik"} location={nameCountry} />
      <TutorLesprivatMatrix />
      <LesprivatKota />
      <TKAFlow location={nameCountry} />
      <TKAPillarsShowcase />
      <BenefitOfTKA location={nameCountry} />

      <section id="program-les-private-matrix-tutoring">
        <ProgramLesPrivatV2 location={nameCountry} />
      </section>
      <section id="fitur-program-les-private">
        <FiturProgramNew location={nameCountry} />
      </section>
      <section id="pilihan-program-les-private">
        <PilihanProgram location={nameCountry} />
      </section>
      <section id="matrix-juga-melayani-les-privat-online">
        <OnlineLesOptions location={nameCountry} />
      </section>
      <section id="pengajar-les-private">
        <MasterTeacherV2 location={nameCountry} />
      </section>
      <ProgramBelajarLesPrivat location={nameCountry} />
      <WhyMatrixFeatures />
      <MatrixSubjects />
      <SuccessStoryLesPrivate location={nameCountry} />
      <TestimoniOrtuSiswaV2 />
      <TestimonialSiswa location={nameCountry} />
      <TestimoniOrtuSiswa location={nameCountry} />
      <section id="asal-sekolah-siswa-matrix-private">
        <AsalSekolahSiswaEdumatrix />
      </section>

      <HowToOrder />
      <AccordionFAQ />
      <GaleriKegiatanBelajar location={nameCountry} />
      <PromoHomepage location={nameCountry} />
      <CTABottomHome />
    </React.Fragment>
  );
};

export default LesPrivateTKAKabupaten;
