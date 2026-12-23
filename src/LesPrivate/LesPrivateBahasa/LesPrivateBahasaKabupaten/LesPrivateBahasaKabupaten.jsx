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
import LesprivatKota from "../../LesPrivateTK/components/LesprivatKota/LesprivatKota";
import ProfileMatrixTutoring from "../../LesPrivateTK/components/ProfileMatrixTutoring/ProfileMatrixTutoring";
import TutorLesprivatMatrix from "../../LesPrivateTK/components/TutorLesprivatMatrix/TutorLesprivatMatrix";
import ContentLesPrivatBahasa from "../components/ContentLesPrivatBahasa/ContentLesPrivatBahasa";
import FlowPembelajaranBahasa from "../components/FlowPembelajaranBahasa/FlowPembelajaranBahasa";
import LanguageOptions from "../components/LanguageOptions/LanguageOptions";
import ProgaramInsenstifBahasa from "../components/ProgaramInsenstifBahasa/ProgaramInsenstifBahasa";
import ProgaramLesPrivatBahasa from "../components/ProgaramLesPrivatBahasa/ProgaramLesPrivatBahasa";
import { jsonEscape } from "../../../helper/security/jsonLd";

const items = [
  {
    text: "Les Privat Bahasa – Guru Privat Bahasa Asing dan BIPA",
    href: "#les-privat-bahasa",
    subItems: [
      {
        text: "Program Les Privat Bahasa Asing dan BIPA",
        href: "#program-les-privat-bahasa",
      },
      {
        text: "Les Privat Bahasa Inggris Conversation dan Les Privat Bahasa Asing Offline dan Online",
        href: "#les-privat-bahasa-inggris",
      },
      {
        text: "Les Privat Bahasa Inggris Conversation dan Les Privat Bahasa Asing Offline dan Online",
        href: "#les-privat-bahasa-inggris",
      },
      {
        text: "Les Privat Bahasa Asing setiap hari dimana saja",
        href: "#les-privat-bahasa-setiap-hari",
      },
      {
        text: "Program Les Privat Bahasa Inggris Coversation dan Bahasa Asing",
        href: "#list-lest-private-bahasa",
      },
    ],
  },
  {
    text: "Pengajar Les Private Bahasa Asing",
    href: "#pengajar-les-private",
  },
  {
    text: "Fitur Program Les Private Bahasa Asing",
    href: "#fitur-program-les-private",
  },
  {
    text: "Pilihan Program Les Private Online/Offline Bahasa Asing",
    href: "#pilihan-program-les-private",
  },
  {
    text: "Program Les Private Matrix  ",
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

const LesPrivateBahasaKabupaten = () => {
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
        const getHero = await getHeroData("BAHASA", "kabupaten");
        setHeroData(getHero);
      } catch (error) {
        console.error("Failed to fetch data:", error);
        setKabupaten({
          kota_kabupaten: formatSlugToName(kabupatenSlug),
        });
        setHeroData({
          heading:
            "Les Privat Bahasa Asing di [LOKASI] - Kuasai Bahasa Asing dengan Tutor Profesional",
          image:
            "https://lesprivat.bimbelmatrix.com/images/DSIKON_BULANAN.webp",
        });
      }
    };

    fetchData();
  }, [kabupatenSlug]);

  let displayedHeading =
    heroData?.heading ||
    `Les Privat Bahasa Asing di ${nameCountry} - Kuasai Bahasa Asing dengan Tutor Profesional`;

  if (heroData?.heading && nameCountry) {
    displayedHeading = heroData.heading.replace("[LOKASI]", nameCountry);
  }

  const heroImageSrc =
    heroData?.image ||
    "https://lesprivat.bimbelmatrix.com/images/DSIKON_BULANAN.webp";

  const baseUrl = "https://lesprivat.bimbelmatrix.com/";
  const canonicalUrl = `${baseUrl}/kursus-bahasa-asing-terbaik/kabupaten/${kabupatenSlug}`;

  // Meta tag untuk Les Privat Bahasa Asing & Inggris
  const pageTitle = `🗣️ Les Privat Bahasa Asing & Inggris di Kabupaten ${nameCountry} - Kuasai TOEFL, IELTS & Percakapan | Matrix Tutoring`;
  const descriptionContent = `Tingkatkan kemampuan berbahasa asing Anda bersama tutor profesional Matrix Tutoring di Kabupaten ${nameCountry}. Belajar Bahasa Inggris, Korea, Jepang, Mandarin, Arab, dan lainnya. Fokus percakapan, grammar, TOEFL, IELTS, hingga ujian internasional. Bisa online atau guru datang ke rumah.`;

  // === Open Graph (Facebook & WhatsApp) ===
  const ogTitle = `Les Privat Bahasa Asing & Inggris di Kabupaten ${nameCountry} | Kursus TOEFL, IELTS & Conversation - Matrix Tutoring`;
  const ogDescription = `Matrix Tutoring menghadirkan kursus dan les privat bahasa asing terbaik di Kabupaten ${nameCountry}. Kuasai Bahasa Inggris, Korea, Jepang, Mandarin, dan Arab dengan metode interaktif dan fleksibel.`;

  const twitterTitle = `Les Privat Bahasa Asing Profesional di Kabupaten ${nameCountry} | Matrix Tutoring`;
  const twitterDescription = `Belajar bahasa Inggris, Korea, Jepang, Mandarin, dan Arab di Kabupaten ${nameCountry} bersama tutor ahli Matrix Tutoring. Fokus percakapan, TOEFL, IELTS, grammar & ujian internasional.`;

  const ogImage =
    "https://lesprivat.bimbelmatrix.com/images/whatsapp_footer.webp";
  const ogImageAlt = `Les Privat Bahasa Asing Inggris Kabupaten ${nameCountry} Matrix Tutoring`;

  const keywords = [
    `Les Privat Bahasa Asing Kabupaten ${nameCountry}`,
    `Les Bahasa Inggris Kabupaten ${nameCountry}`,
    `Les Privat Online Bahasa Kabupaten ${nameCountry}`,
    `Les Privat Offline Bahasa Kabupaten ${nameCountry}`,
    `Program Les Bahasa Asing Kabupaten ${nameCountry}`,
    `Tutor Bahasa Asing Kabupaten ${nameCountry}`,
    `Les Bahasa Jepang Kabupaten ${nameCountry}`,
    `Les Bahasa Mandarin Kabupaten ${nameCountry}`,
    `Les Bahasa Prancis Kabupaten ${nameCountry}`,
    `Les Bahasa Spanyol Kabupaten ${nameCountry}`,
    `Les Bahasa Jerman Kabupaten ${nameCountry}`,
    `Les Bahasa Korea Kabupaten ${nameCountry}`,
    `Les Bahasa Arab Kabupaten ${nameCountry}`,
    `Kursus Bahasa Inggris Kabupaten ${nameCountry}`,
    `Kursus Bahasa Asing Kabupaten ${nameCountry}`,
    `Les Privat Conversation Kabupaten ${nameCountry}`,
    `Bimbingan Belajar Bahasa Asing Kabupaten ${nameCountry}`,
    `Matrix Tutoring Kabupaten ${nameCountry}`,
    `Les Privat Matrix Kabupaten ${nameCountry}`,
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
        <meta property="article:section" content="Les Privat Bahasa Asing" />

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
                        "@id": "${baseUrl}/kursus-bahasa-asing-terbaik",
                        "name": "Les Privat Bahasa Asing"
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
                "description": "Les Privat Bahasa Asing & Inggris terbaik di Kabupaten ${jsonEscape(nameCountry)}. Kursus Bahasa Inggris, Korea, Jepang, Mandarin, dan Arab. Bimbingan TOEFL, IELTS, dan percakapan dengan tutor profesional. Bisa online atau guru datang ke rumah.",
                "url": "https://lesprivat.bimbelmatrix.com/kursus-bahasa-asing-terbaik/kabupaten/${jsonEscape(kabupatenSlug)}",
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
                "keywords": "les privat bahasa Inggris Kabupaten ${jsonEscape(nameCountry)}, kursus TOEFL Kabupaten ${jsonEscape(nameCountry)}, kursus IELTS Kabupaten ${jsonEscape(nameCountry)}, les bahasa Korea Kabupaten ${jsonEscape(nameCountry)}, les bahasa Jepang Kabupaten ${jsonEscape(nameCountry)}, les Mandarin Kabupaten ${jsonEscape(nameCountry)}, guru bahasa asing datang ke rumah, kursus bahasa asing online Kabupaten ${jsonEscape(nameCountry)}, les grammar dan speaking Kabupaten ${jsonEscape(nameCountry)}, bimbel bahasa Inggris profesional"
                },

                {
                  "@type": "WebPage",
                  "@id": "${jsonEscape(canonicalUrl)}#webpage",
                  "url": "${jsonEscape(canonicalUrl)}",
                  "name": "Les Privat Bahasa Asing Kabupaten ${jsonEscape(nameCountry)} | Matrix Tutoring",
                  "inLanguage": "id-ID",
                  "description": "Matrix Tutoring menghadirkan Les Privat Bahasa Asing (Inggris, Korea, Jepang, Mandarin, dll) terbaik di Kabupaten ${jsonEscape(nameCountry)}. Program intensif untuk meningkatkan TOEFL, IELTS, atau kemampuan percakapan.",
                  "isPartOf": { "@id": "${baseUrl}" },
                  "about": { "@id": "${jsonEscape(canonicalUrl)}#organization" },
                  "mainEntity": {
                    "@type": "Service",
                    "name": "Les Privat Bahasa Asing di Kabupaten ${jsonEscape(nameCountry)}",
                    "provider": { "@id": "${jsonEscape(canonicalUrl)}#organization" },
                    "serviceType": "Kursus Bahasa Asing",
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
                      "name": "Apakah Matrix Tutoring menyediakan guru privat datang ke rumah di Kabupaten ${jsonEscape(nameCountry)} untuk kursus Bahasa Asing?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Ya, Matrix Tutoring menyediakan guru privat yang dapat datang langsung ke rumah siswa di Kabupaten ${jsonEscape(nameCountry)} untuk belajar berbagai Bahasa Asing. Jadwal bisa disesuaikan dengan kebutuhan belajar Anda."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Apakah tersedia les privat online untuk Bahasa Asing (misalnya TOEFL/IELTS) di Kabupaten ${jsonEscape(nameCountry)}?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Tentu. Matrix Tutoring menyediakan layanan les privat Bahasa Asing, termasuk persiapan TOEFL dan IELTS, secara online dengan guru profesional dan sistem belajar interaktif."
                      }
                    },
                    {
                      "@type": "Question",
                      "name": "Bahasa asing apa saja yang diajarkan dalam program Les Privat Bahasa Asing Matrix Tutoring?",
                      "acceptedAnswer": {
                        "@type": "Answer",
                        "text": "Matrix Tutoring melayani les privat untuk Bahasa Inggris, Korea, Jepang, Mandarin, Jerman, Arab, dan lain-lain. Kami juga menyediakan program khusus TOEFL/IELTS."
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
      <EmbrelaSlider location={nameCountry} />
      <ImpactStatistics />
      <TableOfContents title="Table of Contents" items={items} />
      <ContentLesPrivatBahasa />
      <ProgaramLesPrivatBahasa />
      <ProgaramInsenstifBahasa location={nameCountry} />
      <FlowPembelajaranBahasa />
      <LanguageOptions location={nameCountry} />
      <ProfileMatrixTutoring
        location={nameCountry}
        title={"Bahasa Asing Terbaik" + " di " + nameCountry}
      />
      <TutorLesprivatMatrix />
      <LesprivatKota />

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
      <section id="asal-sekolah-siswa-matrix-tutoring-private">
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

export default LesPrivateBahasaKabupaten;
