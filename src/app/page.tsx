'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import AboutInteractive from "@/components/AboutInteractive";
import HeroLiquid from "@/components/HeroLiquid";
import PrepareExplodedView from "@/components/PrepareExplodedView";
import ProgramsInfiniteZoom from "@/components/ProgramsInfiniteZoom";
import IntroSplash from "@/components/IntroSplash";
import styles from "./page.module.css";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#program", label: "Program" },
  { href: "#explore", label: "Explore" },
  { href: "#prepare", label: "Prepare" },
  { href: "#connect", label: "Connect" },
  { href: "#network", label: "Network" },
  { href: "#value", label: "Value" },
];

const exploreRows = [
  {
    num: "01",
    title: "Learning Immersion",
    sub: "Pengalaman Belajar dan Interaksi Langsung",
    desc: "Memberikan kesempatan kepada siswa untuk merasakan pengalaman belajar di sekolah, universitas, dan lingkungan masyarakat setempat melalui kegiatan akademik, pertukaran budaya, serta pembelajaran kolaboratif.",
    image: "/explore-immersion.jpg",
    alt: "Learning Immersion — pengalaman belajar langsung",
  },
  {
    num: "02",
    title: "Thematic Learning Journey",
    sub: "Perjalanan Belajar Berbasis Tema",
    desc: "Mengajak siswa mengeksplorasi tema budaya, teknologi, bisnis, industri, dan keberlanjutan melalui kunjungan serta aktivitas dengan tujuan belajar yang jelas.",
    image: "/explore-journey.jpg",
    alt: "Thematic Learning Journey — perjalanan belajar berbasis tema",
  },
  {
    num: "03",
    title: "Academic Event Support",
    sub: "Pendampingan Kegiatan Akademik Internasional",
    desc: "Mendukung kebutuhan perjalanan dan koordinasi logistik bagi sekolah atau kelompok siswa yang mengikuti kompetisi internasional maupun kegiatan akademik di luar negeri.",
    image: "/explore-support.jpg",
    alt: "Academic Event Support — pendampingan kegiatan akademik",
  },
];

const connectCards = [
  {
    title: "Student Exchange",
    desc: "Siswa belajar, berinteraksi, dan mengenal budaya serta sistem pendidikan di sekolah mitra luar negeri.",
    descEn:
      "Students learn, interact, and experience the culture and education system of partner schools abroad.",
    image: "/connect-student-exchange.jpg",
    alt: "Dua siswa berdiskusi sambil membawa buku di lingkungan kampus",
  },
  {
    title: "Teacher Development",
    desc: "Pengembangan kompetensi guru melalui observasi, pelatihan, diskusi profesional, dan pertukaran praktik terbaik (best practices).",
    descEn:
      "Teacher competency development through observation, training, professional discussion, and the exchange of best practices.",
    image: "/connect-teacher-development.jpg",
    alt: "Guru memaparkan materi di depan kelas",
  },
  {
    title: "Academic Visit",
    desc: "Kunjungan ke universitas, sekolah, lembaga riset, atau institusi pendidikan sebagai sarana memperluas wawasan akademik, mengenal lingkungan belajar internasional, dan memperoleh inspirasi untuk studi lanjut.",
    descEn:
      "Visits to universities, schools, research institutions, or educational bodies to broaden academic insight, experience international learning environments, and gather inspiration for further study.",
    image: "/connect-academic-visit.jpg",
    alt: "Wisudawan berjalan di depan gedung universitas",
  },
  {
    title: "Sister School Partnership",
    desc: "Program kemitraan jangka panjang antara sekolah di Indonesia dan sekolah luar negeri untuk membangun kolaborasi berkelanjutan dalam bidang akademik, budaya, dan pengembangan pendidikan.",
    descEn:
      "Long-term partnership programmes between schools in Indonesia and schools abroad to build sustainable collaboration in academics, culture, and educational development.",
    image: "/connect-sister-school.jpg",
    alt: "Dua tangan menyatukan potongan puzzle kayu sebagai simbol kemitraan",
  },
  {
    title: "Collaborative Student Project",
    desc: "Kolaborasi antara peserta didik dari dua negara dalam mengerjakan proyek atau pembelajaran bersama untuk mengembangkan kemampuan berpikir kritis, komunikasi, kolaborasi, dan pemahaman lintas budaya.",
    descEn:
      "Collaboration between learners from two countries on shared projects or learning activities to develop critical thinking, communication, collaboration, and cross-cultural understanding.",
    image: "/connect-collaborative-project.jpg",
    alt: "Siswa dari dua negara mengerjakan proyek bersama di meja",
  },
];

type NetworkItem = {
  code: string;
  country: string;
  focus: string;
};

const networkCountries: NetworkItem[] = [
  {
    code: "ID",
    country: "Indonesia",
    focus: "Program belajar berbasis budaya, industri kreatif, dan keberlanjutan lokal",
  },
  {
    code: "MY",
    country: "Malaysia",
    focus: "Kunjungan universitas, heritage exchange, dan eksplorasi STEM & urban design",
  },
  {
    code: "SG",
    country: "Singapore",
    focus: "Eksposur kampus global, teknologi, inovasi kota, dan keberlanjutan",
  },
  {
    code: "TH",
    country: "Thailand",
    focus: "Pembelajaran lintas budaya, kewirausahaan kreatif, dan pendidikan komunitas",
  },
  {
    code: "JP",
    country: "Japan",
    focus: "Riset teknologi, disiplin budaya, dan wawasan pendidikan lanjutan",
  },
  {
    code: "KR",
    country: "South Korea",
    focus: "Industri kreatif, inovasi digital, dan eksplorasi lingkungan kampus",
  },
  {
    code: "HK",
    country: "Hong Kong",
    focus: "Eksposur bisnis internasional, arsitektur modern, dan studi perkotaan",
  },
  {
    code: "TW",
    country: "Taiwan",
    focus: "Pendidikan tinggi berbasis sains, teknik, dan kolaborasi akademik",
  },
  {
    code: "AU",
    country: "Australia",
    focus: "Jalur studi luar negeri, kesiapan global, dan pengalaman kampus internasional",
  },
];

const values = [
  {
    title: "Untuk Siswa",
    items: [
      "Memahami materi pelajaran melalui pengalaman nyata.",
      "Mengembangkan kemandirian, komunikasi, dan kemampuan beradaptasi.",
      "Mengenal budaya, lingkungan pendidikan, dan peluang studi global.",
    ],
  },
  {
    title: "Untuk Sekolah",
    items: [
      "Pengayaan pembelajaran yang mendukung tujuan pendidikan.",
      "Penguatan profil sekolah melalui eksposur global dan kolaborasi internasional.",
      "Dokumentasi kegiatan, hasil proyek, dan refleksi pembelajaran.",
    ],
  },
  {
    title: "Untuk Orang Tua",
    items: [
      "Memberi anak kesempatan mengenal dunia di luar lingkungan sehari-hari.",
      "Mendukung kepercayaan diri, kemandirian, dan kedewasaan.",
      "Membantu anak mengenali minat serta pilihan pendidikan masa depan.",
    ],
  },
];

function CountryFlag({ code }: { code: string }) {
  switch (code) {
    case "ID":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="12" fill="#CE1126" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
        </svg>
      );
    case "MY":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <rect width="36" height="3.4" y="0" fill="#CC0001" />
          <rect width="36" height="3.4" y="6.8" fill="#CC0001" />
          <rect width="36" height="3.4" y="13.6" fill="#CC0001" />
          <rect width="36" height="3.4" y="20.4" fill="#CC0001" />
          <rect width="18" height="13.6" fill="#010066" />
          <circle cx="8" cy="6.8" r="4" fill="#FFCC00" />
          <circle cx="9.3" cy="6.8" r="3.2" fill="#010066" />
        </svg>
      );
    case "SG":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="12" fill="#EF3340" />
          <rect y="12" width="36" height="12" fill="#FFFFFF" />
          <circle cx="8.5" cy="6" r="4" fill="#FFFFFF" />
          <circle cx="10" cy="6" r="3.4" fill="#EF3340" />
        </svg>
      );
    case "TH":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#A51931" />
          <rect y="4" width="36" height="16" fill="#F4F5F8" />
          <rect y="8" width="36" height="8" fill="#2D2A4A" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="6" fill="#BC002D" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="5.5" fill="#CD2E3A" />
          <path d="M12.5,12 a5.5,5.5 0 0,0 11,0 z" fill="#0047A0" />
        </svg>
      );
    case "HK":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#DE2910" />
          <circle cx="18" cy="12" r="4.5" fill="#FFFFFF" />
        </svg>
      );
    case "TW":
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#FE0000" />
          <rect width="18" height="12" fill="#000095" />
          <circle cx="9" cy="6" r="3.5" fill="#FFFFFF" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 24" className={styles.flagSvg} aria-hidden="true">
          <rect width="36" height="24" fill="#00008B" />
          <rect width="18" height="12" fill="#012169" />
          <path d="M0,0 L18,12 M18,0 L0,12" stroke="#FFFFFF" strokeWidth="2" />
          <path d="M9,0 V12 M0,6 H18" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M9,0 V12 M0,6 H18" stroke="#C8102E" strokeWidth="2" />
          <circle cx="27" cy="7" r="1.4" fill="#FFFFFF" />
          <circle cx="29" cy="14" r="1.4" fill="#FFFFFF" />
          <circle cx="23" cy="16" r="1.4" fill="#FFFFFF" />
        </svg>
      );
  }
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const targets = document.querySelectorAll(`.${styles.reveal}`);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.page}>
      <IntroSplash />
      <header className={styles.topbar}>
        <div className={styles.nav}>
          <a className={styles.brand} href="#home" aria-label="NEXPLORA Home">
            <Image
              src="/nexplora-logo-transparent.png"
              alt="NEXPLORA - Experiential Learning Partner"
              width={170}
              height={58}
              priority
              className={styles.brandLogo}
            />
          </a>

          <button
            type="button"
            className={styles.menuToggle}
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Buka menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? "×" : "☰"}
          </button>

          <nav
            className={`${styles.navLinks} ${menuOpen ? styles.open : ""}`}
            id="navLinks"
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} onClick={closeMenu}>
                {item.label}
              </a>
            ))}
            <a
              className={`${styles.btn} ${styles.btnPrimary} ${styles.navCta}`}
              href="https://wa.me/6281113057890"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
            >
              KONSULTASI ↗
            </a>
          </nav>
        </div>
      </header>

      <main>
        <HeroLiquid />

        <AboutInteractive />

        <ProgramsInfiniteZoom />

        {/* EXPLORE SECTION matching screenshot */}
        <section className={`${styles.section} ${styles.exploreSection}`} id="explore">
          <div className={styles.container}>
            <div className={`${styles.sectionBrandBar} ${styles.reveal}`}>
              <div>
                <span className={styles.sectionOrangeDisplay}>EXPLORE</span>
                <span className={styles.sectionSubCaption}>
                  Experience Beyond the Classroom
                </span>
              </div>
              <Image
                src="/nexplora-logo-transparent.png"
                alt="NEXPLORA"
                width={160}
                height={54}
                className={styles.inlineSectionLogo}
              />
            </div>

            <div className={`${styles.exploreIntro} ${styles.reveal}`}>
              <h2>
                Mengubah Destinasi Menjadi Ruang Pembelajaran
                <span className={styles.sectionHeadlineEn}>
                  Turn Destinations into Learning Environments
                </span>
              </h2>
              <p>
                EXPLORE menghadirkan perjalanan edukasi yang menghubungkan
                peserta dengan budaya, institusi pendidikan, industri, dan
                komunitas melalui pengalaman nyata.
                <span className={styles.sectionLeadEn}>
                  EXPLORE connects learners with cultures, educational
                  institutions, industries, and communities through purposeful,
                  real-world experiences.
                </span>
              </p>
            </div>

            <div className={styles.exploreRowsList}>
              {exploreRows.map((row) => (
                <article
                  key={row.num}
                  className={`${styles.exploreRowCard} ${styles.reveal}`}
                >
                  <div className={styles.exploreRowMedia}>
                    <Image
                      src={row.image}
                      alt={row.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 280px"
                      className={styles.cover}
                    />
                  </div>
                  <div className={styles.exploreRowBody}>
                    <span className={styles.exploreRowSub}>
                      {row.num} · {row.sub}
                    </span>
                    <h3>{row.title}</h3>
                    <p>{row.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <PrepareExplodedView />

        {/* CONNECT SECTION (3 + 2 centered grid) matching screenshot */}
        <section className={`${styles.section} ${styles.connectSection}`} id="connect">
          <div className={styles.container}>
            <div className={`${styles.sectionBrandBar} ${styles.reveal}`}>
              <div>
                <span className={styles.sectionOrangeDisplay}>CONNECT</span>
                <span className={styles.sectionSubCaption}>
                  Building Connections Across Culture
                </span>
              </div>
              <Image
                src="/nexplora-logo-transparent.png"
                alt="NEXPLORA"
                width={160}
                height={54}
                className={styles.inlineSectionLogo}
              />
            </div>

            <div className={`${styles.exploreIntro} ${styles.reveal}`}>
              <h2>
                Belajar Bersama. Bertumbuh Bersama.
                <span className={styles.sectionHeadlineEn}>
                  Learn Together. Grow Together.
                </span>
              </h2>
              <p>
                CONNECT membangun kolaborasi lintas budaya melalui kemitraan
                sekolah, pertukaran pelajar, dan pengembangan pendidik.
                <span className={styles.sectionLeadEn}>
                  CONNECT builds cross-cultural collaboration through school
                  partnerships, student exchanges, and educator development.
                </span>
              </p>
            </div>

            <div className={styles.connectCardsTop}>
              {connectCards.slice(0, 3).map((card) => (
                <article
                  key={card.title}
                  className={`${styles.connectCard} ${styles.reveal}`}
                >
                  <div className={styles.connectCardImg}>
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      className={`${styles.cover} ${styles.zoomImgLayerBase}`}
                    />
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      className={`${styles.cover} ${styles.zoomImgLayerEcho}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3>{card.title}</h3>
                  <p>
                    {card.desc}
                    <span className={styles.sectionLeadEn}>{card.descEn}</span>
                  </p>
                </article>
              ))}
            </div>

            <div className={styles.connectCardsBottom}>
              {connectCards.slice(3).map((card) => (
                <article
                  key={card.title}
                  className={`${styles.connectCard} ${styles.reveal}`}
                >
                  <div className={styles.connectCardImg}>
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      className={`${styles.cover} ${styles.zoomImgLayerBase}`}
                    />
                    <Image
                      src={card.image}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 320px"
                      className={`${styles.cover} ${styles.zoomImgLayerEcho}`}
                      aria-hidden="true"
                    />
                  </div>
                  <h3>{card.title}</h3>
                  <p>
                    {card.desc}
                    <span className={styles.sectionLeadEn}>{card.descEn}</span>
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* OUR GLOBAL NETWORK SECTION matching screenshot */}
        <section
          className={`${styles.section} ${styles.networkSection}`}
          id="network"
        >
          <div className={styles.container}>
            <div className={`${styles.networkHead} ${styles.reveal}`}>
              <span className={styles.networkOrangeDisplay}>
                OUR GLOBAL NETWORK
              </span>
              <span
                className={`${styles.sectionSubCaption} ${styles.sectionSubCaptionDark}`}
              >
                Build Connections Across Cultures
              </span>
              <h2>
                Destinasi Global. Pengalaman Belajar Bermakna.
                <span className={styles.sectionHeadlineEn}>
                  Global Destinations. Meaningful Learning Experiences.
                </span>
              </h2>
              <p>
                Nexplora menghubungkan peserta dengan budaya, lingkungan
                pendidikan, dunia industri, dan perspektif nyata melalui
                berbagai destinasi.
                <span className={styles.sectionLeadEn}>
                  Nexplora connects learners with diverse cultures, educational
                  environments, industries, and real-world perspectives across
                  destinations.
                </span>
              </p>
            </div>

            <div className={`${styles.networkMarquee} ${styles.reveal}`} aria-label="Daftar negara jaringan global">
              <div className={styles.networkTrack}>
                <div className={styles.networkGroup}>
                  {networkCountries.map((item) => (
                    <article className={styles.networkCard} key={item.code}>
                      <div className={styles.networkCardTop}>
                        <CountryFlag code={item.code} />
                        <span className={styles.networkCountryName}>{item.country}</span>
                      </div>
                      <p className={styles.networkCardFocus}>{item.focus}</p>
                    </article>
                  ))}
                </div>
                <div className={styles.networkGroup} aria-hidden="true">
                  {networkCountries.map((item) => (
                    <article className={styles.networkCard} key={`${item.code}-dup`}>
                      <div className={styles.networkCardTop}>
                        <CountryFlag code={item.code} />
                        <span className={styles.networkCountryName}>{item.country}</span>
                      </div>
                      <p className={styles.networkCardFocus}>{item.focus}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* OUR VALUE SECTION matching screenshot */}
        <section className={`${styles.section} ${styles.valueSection}`} id="value">
          <div className={styles.container}>
            <div className={`${styles.sectionBrandBar} ${styles.reveal}`}>
              <div>
                <span className={styles.sectionOrangeDisplay}>OUR VALUE</span>
              </div>
              <Image
                src="/nexplora-logo-transparent.png"
                alt="NEXPLORA"
                width={160}
                height={54}
                className={styles.inlineSectionLogo}
              />
            </div>

            <h2 className={`${styles.valueHeadline} ${styles.reveal}`}>
              Manfaat Nyata bagi Siswa, Sekolah, dan Orang Tua
              <span className={styles.sectionHeadlineEn}>
                Meaningful Benefits for Students, Schools &amp; Parents
              </span>
            </h2>

            <p className={`${styles.valueLeadCopy} ${styles.reveal}`}>
              Belajar, berkembang, dan lebih siap menghadapi masa depan melalui
              pengalaman perjalanan edukatif yang bermakna.
              <span className={styles.sectionLeadEn}>
                Learn, grow, and be better prepared for the future through
                meaningful educational journeys.
              </span>
            </p>

            <div className={styles.valueRows}>
              {values.map((group) => (
                <article
                  key={group.title}
                  className={`${styles.valueRowItem} ${styles.reveal}`}
                >
                  <h3>{group.title}</h3>
                  <ul>
                    {group.items.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <div className={`${styles.valueCtaBar} ${styles.reveal}`} id="contact">
              <div>
                <strong>Siap merancang perjalanan belajar berikutnya?</strong>
                <span>
                  Ceritakan kebutuhan sekolah atau keluarga Anda bersama tim kami.
                </span>
              </div>
              <div className={styles.contactLine}>
                <a
                  className={`${styles.btn} ${styles.btnPrimary}`}
                  href="https://wa.me/6281113057890"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp +62 811 1305 7890 â†—
                </a>
                <a
                  className={`${styles.btn} ${styles.btnDarkOutline}`}
                  href="mailto:info@nexplora.co.id"
                >
                  Email NEXPLORA
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerGrid}>
            <div>
              <div className={styles.footerBrand}>
                <Image
                  src="/nexplora-footer-logo-transparent.png"
                  alt="NEXPLORA - Experiential Learning Partner"
                  width={240}
                  height={100}
                  className={styles.footerLogo}
                />
              </div>
              <p className={styles.footerAbout}>
                Experiential Learning Partner. Purposeful learning, real-world
                exposure, and meaningful connections.
              </p>
            </div>
            <div>
              <h4>Explore</h4>
              <div className={styles.footerLinks}>
                <a href="#about">About</a>
                <a href="#program">Program</a>
                <a href="#explore">Explore</a>
                <a href="#prepare">Prepare</a>
                <a href="#connect">Connect</a>
                <a href="#network">Global Network</a>
                <a href="#value">Our Value</a>
              </div>
            </div>
            <div>
              <h4 className={styles.footerContactHeading}>
                Let&apos;s create the next learning journey
              </h4>
              <div className={styles.footerLinks}>
                <a href="tel:+6281113057890">+62 811 1305 7890</a>
                <a href="mailto:info@nexplora.co.id">info@nexplora.co.id</a>
                <a href="https://www.nexplora.co.id">www.nexplora.co.id</a>
                <p className={styles.footerAddress}>
                  Bintaro Trade Center Blok C2 No. 21
                  <br />
                  Jl. Jend. Sudirman, Tangerang Selatan, Banten 15224
                </p>
              </div>
            </div>
          </div>

          <div className={styles.footerCyanLine} aria-hidden="true" />

          <div className={styles.copyright}>
            <span>Â© NEXPLORA â€¢ Experiential Learning Partner</span>
            <span>Learning first. Destination follows.</span>
          </div>
        </div>
      </footer>

      <a
        className={styles.whatsapp}
        href="https://wa.me/6281113057890"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
      >
        âœ†
      </a>
    </div>
  );
}


