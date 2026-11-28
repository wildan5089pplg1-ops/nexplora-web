'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import styles from "./page.module.css";

const navItems = [
  { href: "#about", label: "About" },
  { href: "#why", label: "Why" },
  { href: "#program", label: "Program" },
  { href: "#explore", label: "Explore" },
  { href: "#prepare", label: "Prepare" },
  { href: "#value", label: "Value" },
  { href: "#contact", label: "Contact" },
];

const prepareItems = [
  {
    num: "01",
    title: "Future Education Pathway",
    desc: "Mengeksplorasi pilihan studi, universitas, persyaratan pendaftaran, dan peluang beasiswa.",
    image: "/prepare-pathway.jpg",
    alt: "Future Education Pathway",
  },
  {
    num: "02",
    title: "Global Readiness",
    desc: "Mengembangkan wawasan lintas budaya, kemandirian, komunikasi, dan kemampuan beradaptasi.",
    image: "/prepare-global.jpg",
    alt: "Global Readiness",
  },
  {
    num: "03",
    title: "Study Abroad Preparation",
    desc: "Pendampingan persiapan aplikasi universitas, dokumen, visa, hingga keberangkatan.",
    image: "/prepare-study.jpg",
    alt: "Study Abroad Preparation",
  },
];

const differences = [
  {
    num: "01 / PURPOSE",
    title: "Learning with Purpose",
    desc: "Program dirancang berdasarkan tema dan tujuan pembelajaran, bukan sekadar daftar destinasi.",
  },
  {
    num: "02 / EXPOSURE",
    title: "Direct Exposure",
    desc: "Siswa melihat lingkungan pendidikan, budaya, dan dunia profesional secara langsung.",
  },
  {
    num: "03 / PARTICIPATION",
    title: "Active Participation",
    desc: "Peserta terlibat dalam diskusi, pertukaran budaya, observasi, dan proyek kolaboratif.",
  },
  {
    num: "04 / FLEXIBILITY",
    title: "Designed Around the School",
    desc: "Tema, durasi, destinasi, dan aktivitas disesuaikan dengan kebutuhan peserta didik.",
  },
];

type Program = {
  num: string;
  title: string;
  sub: string;
  desc: string;
  image?: string;
  alt?: string;
};

const programs: Program[] = [
  {
    num: "01",
    title: "Learning Immersion",
    sub: "Pengalaman Belajar dan Interaksi Langsung",
    desc: "Memberikan kesempatan kepada siswa untuk merasakan pengalaman belajar di sekolah, universitas, dan lingkungan masyarakat setempat melalui kegiatan akademik, pertukaran budaya, serta pembelajaran kolaboratif.",
    image: "/explore-immersion.jpg",
    alt: "Siswa belajar dan berinteraksi langsung",
  },
  {
    num: "02",
    title: "Thematic Learning Journey",
    sub: "Perjalanan Belajar Berbasis Tema",
    desc: "Mengajak siswa mengeksplorasi tema budaya, teknologi, bisnis, industri, dan keberlanjutan melalui kunjungan serta aktivitas dengan tujuan belajar yang jelas.",
    image: "/explore-journey.jpg",
    alt: "Perjalanan belajar berbasis tema",
  },
  {
    num: "03",
    title: "Academic Event Support",
    sub: "Pendampingan Kegiatan Akademik Internasional",
    desc: "Mendukung kebutuhan perjalanan dan koordinasi logistik bagi sekolah atau kelompok siswa yang mengikuti kompetisi internasional maupun kegiatan akademik di luar negeri.",
    image: "/explore-support.jpg",
    alt: "Pendampingan kegiatan akademik internasional",
  },
  {
    num: "04",
    title: "Future Education Pathway",
    sub: "Perencanaan Pendidikan Masa Depan",
    desc: "Membantu siswa mengeksplorasi pilihan studi lanjutan, mengenali universitas dan program yang sesuai, serta memahami persyaratan pendaftaran dan peluang beasiswa.",
  },
  {
    num: "05",
    title: "Global Readiness & Study Abroad Preparation",
    sub: "Persiapan Menghadapi Dunia Global",
    desc: "Mempersiapkan siswa melalui pengembangan wawasan lintas budaya, kemandirian, komunikasi, aplikasi universitas, dokumen, visa, hingga persiapan keberangkatan.",
  },
];

const journeys = [
  {
    num: "01 / EXPLORE",
    title: "Experience Beyond the Classroom",
    desc: "Memberikan pengalaman belajar melalui perjalanan edukatif di Indonesia maupun luar negeri.",
    image: "/program-explore.jpg",
    alt: "Siswa mengeksplorasi pembelajaran",
  },
  {
    num: "02 / PREPARE",
    title: "Grow for the Future",
    desc: "Mendampingi siswa dan orang tua merencanakan jalur pendidikan serta kesiapan menghadapi dunia global.",
    image: "/program-prepare.jpg",
    alt: "Persiapan pendidikan",
  },
  {
    num: "03 / CONNECT",
    title: "Build Connections Across Cultures",
    desc: "Membuka peluang kemitraan dan kolaborasi antara institusi pendidikan lintas negara.",
    image: "/program-connect.jpg",
    alt: "Kolaborasi lintas budaya",
  },
];

const values = [
  {
    icon: "✦",
    title: "Untuk Siswa",
    items: [
      "Memahami materi pelajaran melalui pengalaman nyata.",
      "Mengembangkan kemandirian, komunikasi, dan kemampuan beradaptasi.",
      "Mengenal budaya, lingkungan pendidikan, dan peluang studi global.",
    ],
  },
  {
    icon: "◎",
    title: "Untuk Sekolah",
    items: [
      "Pengayaan pembelajaran yang mendukung tujuan pendidikan.",
      "Penguatan profil sekolah melalui eksposur global dan kolaborasi internasional.",
      "Dokumentasi kegiatan, hasil proyek, dan refleksi pembelajaran.",
    ],
  },
  {
    icon: "◇",
    title: "Untuk Orang Tua",
    items: [
      "Memberi anak kesempatan mengenal dunia di luar lingkungan sehari-hari.",
      "Mendukung kepercayaan diri, kemandirian, dan kedewasaan.",
      "Membantu anak mengenali minat serta pilihan pendidikan masa depan.",
    ],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePrepare, setActivePrepare] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(`.${styles.reveal}`).forEach((target) => {
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div className={`${styles.container} ${styles.nav}`}>
          <a className={styles.brand} href="#home" aria-label="NEXPLORA Home">
            <Image
              src="/nexplora-logo-white-transparent.png"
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
              className={`${styles.btn} ${styles.btnOutline} ${styles.navCta}`}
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
        <section className={styles.hero} id="home">
          <div className={styles.heroBg}>
            <Image
              src="/hero.jpg"
              alt="Siswa NEXPLORA dalam kegiatan belajar"
              fill
              priority
              sizes="100vw"
              className={styles.cover}
            />
          </div>
          <div className={`${styles.container} ${styles.heroContent}`}>
            <span className={styles.heroKicker}>
              Experiential Learning Partner · Sejak 2015
            </span>
            <h1>
              Learning goes
              <br />
              <span>beyond</span> the
              <br />
              classroom.
            </h1>
            <p>
              Kami mengubah perjalanan menjadi pengalaman belajar nyata —
              lintas budaya, sekolah, dan komunitas.
            </p>
            <div className={styles.heroActions}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="#program">
                EXPLORE PROGRAMS ↗
              </a>
              <a
                className={`${styles.btn} ${styles.btnOutline}`}
                href="https://wa.me/6281113057890"
                target="_blank"
                rel="noopener noreferrer"
              >
                KONSULTASI
              </a>
            </div>
            <div className={styles.heroNote}>
              <div>
                <strong>2015</strong> Perjalanan edukatif
              </div>
              <div>
                <strong>3</strong> Negara yang dijelajahi
              </div>
              <div>
                <strong>Asia</strong> &amp; beyond
              </div>
            </div>
          </div>
          <span className={styles.heroCaption}>
            Momen dari perjalanan belajar NEXPLORA
          </span>
        </section>

        <section className={styles.section} id="about">
          <div className={`${styles.container} ${styles.introGrid}`}>
            <div className={`${styles.imageStack} ${styles.reveal}`}>
              <div className={styles.imageMain}>
                <Image
                  src="/about-1.jpg"
                  alt="Siswa belajar dan berdiskusi bersama"
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  className={styles.cover}
                />
              </div>
              <div className={styles.imageSecondary}>
                <Image
                  src="/about-2.jpg"
                  alt="Kolaborasi siswa NEXPLORA"
                  fill
                  sizes="(max-width: 900px) 45vw, 18vw"
                  className={styles.cover}
                />
              </div>
              <div className={styles.imageTag}>
                Learning first.
                <br />
                Destination follows.
              </div>
            </div>

            <div className={`${styles.introCopy} ${styles.reveal}`}>
              <span className={styles.eyebrow}>About NEXPLORA</span>
              <h2 className={styles.sectionTitle}>
                We Are More Than a Travel Provider
              </h2>
              <p>
                NEXPLORA adalah mitra pengalaman belajar bagi sekolah,
                institusi pendidikan, siswa, dan keluarga yang ingin
                menghadirkan pembelajaran lebih luas dari ruang kelas.
              </p>
              <p>
                Sebagai unit business dari Fameera Travel, dengan pengalaman
                menangani international education trip sejak 2015, kami
                merancang program yang menghubungkan peserta didik dengan
                sekolah, universitas, dunia industri, budaya, dan kehidupan
                masyarakat secara langsung.
              </p>
              <p>
                Kami membantu menghubungkan tujuan pembelajaran, pengalaman
                nyata, dan hasil bermakna yang relevan dengan perkembangan
                peserta.
              </p>
              <div className={styles.miniPoints}>
                <div>Learning Goals</div>
                <div>Real Experiences</div>
                <div>Meaningful Outcomes</div>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.darkSection}`} id="why">
          <div className={`${styles.container} ${styles.whyGrid}`}>
            <div className={`${styles.whyMedia} ${styles.reveal}`}>
              <div className={styles.whyPhoto}>
                <Image
                  src="/nexploraimg.jpeg"
                  alt="Kegiatan belajar NEXPLORA"
                  fill
                  sizes="(max-width: 900px) 100vw, 42vw"
                  className={styles.cover}
                />
              </div>
              <div className={styles.whyPhotoLabel}>
                <span>Why NEXPLORA</span>
                <strong>
                  Learning first.
                  <br />
                  Destination follows.
                </strong>
              </div>
            </div>
            <div className={styles.whyCopy}>
              <span className={styles.eyebrow}>Why NEXPLORA</span>
              <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
                Because every journey should have a purpose
              </h2>
              <p className={styles.lead}>
                Purposeful learning. Real-world exposure. Active participation.
                Programs designed around your school.
              </p>
              <div className={styles.whyList}>
                {differences.map((item) => (
                  <article key={item.num} className={styles.whyItem}>
                    <span className={styles.whyNum}>{item.num}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.pathways}`} id="explore">
          <div className={styles.container}>
            <div className={styles.pathHead}>
              <div>
                <span className={styles.eyebrow}>What brings you to NEXPLORA?</span>
                <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
                  Three ways to open a world of possibilities
                </h2>
              </div>
              <p className={styles.lead}>
                Kami mendampingi perjalanan belajar, persiapan masa depan, serta
                kolaborasi pendidikan lintas budaya.
              </p>
            </div>
            <div className={styles.pathGrid}>
              {journeys.map((item) => (
                <a
                  key={item.num}
                  className={`${styles.pathCard} ${styles.reveal}`}
                  href="#contact"
                  aria-label={`Diskusikan ${item.title}`}
                >
                  <div className={styles.pathImg}>
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                      className={styles.cover}
                    />
                    <span className={styles.pathNum}>{item.num}</span>
                  </div>
                  <div className={styles.pathBody}>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                    <span className={styles.pathArrow} aria-hidden="true">
                      ↗
                    </span>
                  </div>
                </a>
              ))}
            </div>
            <p className={styles.pathNote}>
              <strong>Bukan sekadar itinerary.</strong> Setiap jalur dimulai dari
              tujuan belajar yang jelas.
            </p>
          </div>
        </section>

        <section
          className={`${styles.section} ${styles.prepareSection}`}
          id="prepare"
        >
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.reveal}`}>
              <span className={styles.eyebrow}>Prepare</span>
              <h2 className={styles.sectionTitle}>Grow for the future.</h2>
              <p className={styles.lead}>
                Mendampingi siswa dan orang tua merencanakan jalur pendidikan ke
                luar negeri serta membangun kesiapan menghadapi lingkungan
                global.
              </p>
            </div>
            <div className={styles.prepareShowcase}>
              <div className={`${styles.prepareStage} ${styles.reveal}`}>
                {prepareItems.map((item, index) => (
                  <div
                    key={item.title}
                    className={`${styles.prepareSlide} ${
                      activePrepare === index ? styles.prepareSlideActive : ""
                    }`}
                    aria-hidden={activePrepare !== index}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 900px) 100vw, 55vw"
                      className={styles.cover}
                    />
                    <span className={styles.prepareSlideTag}>
                      {item.num} / {item.title}
                    </span>
                  </div>
                ))}
                <div className={styles.prepareStageBar}>
                  {prepareItems.map((item, index) => (
                    <button
                      key={item.num}
                      type="button"
                      className={`${styles.prepareDot} ${
                        activePrepare === index ? styles.prepareDotActive : ""
                      }`}
                      onClick={() => setActivePrepare(index)}
                      aria-label={`Lihat ${item.title}`}
                      aria-pressed={activePrepare === index}
                    />
                  ))}
                </div>
              </div>
              <div className={`${styles.prepareList} ${styles.reveal}`}>
                {prepareItems.map((item, index) => (
                  <button
                    key={item.title}
                    type="button"
                    className={`${styles.prepareItem} ${
                      activePrepare === index ? styles.prepareItemActive : ""
                    }`}
                    onClick={() => setActivePrepare(index)}
                    onMouseEnter={() => setActivePrepare(index)}
                    onFocus={() => setActivePrepare(index)}
                    aria-pressed={activePrepare === index}
                  >
                    <span className={styles.prepareNum}>{item.num}</span>
                    <span className={styles.prepareItemBody}>
                      <span className={styles.prepareItemTitle}>
                        {item.title}
                      </span>
                      <span className={styles.prepareItemDesc}>
                        {item.desc}
                      </span>
                    </span>
                    <span className={styles.prepareArrow} aria-hidden="true">
                      ↗
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section} id="program">
          <div className={styles.container}>
            <span className={styles.eyebrow}>Our Programs</span>
            <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
              Kami Merancang Perjalanan Belajar yang Bermakna
            </h2>
            <p className={styles.lead}>
              Menghubungkan siswa dengan dunia pendidikan, industri, budaya,
              dan kehidupan nyata.
            </p>
            <div className={styles.programList}>
              {programs.map((item) => (
                <article key={item.num} className={styles.program}>
                  <span className={styles.programNo}>{item.num}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <span className={styles.programSub}>{item.sub}</span>
                  </div>
                  <p>{item.desc}</p>
                  {item.image && item.alt ? (
                    <div className={styles.programThumb}>
                      <Image
                        src={item.image}
                        alt={item.alt}
                        fill
                        sizes="110px"
                        className={styles.cover}
                      />
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="value">
          <div className={styles.container}>
            <span className={styles.eyebrow}>The Value</span>
            <h2 className={`${styles.sectionTitle} ${styles.reveal}`}>
              Manfaat Nyata bagi Siswa, Sekolah, dan Orang Tua
            </h2>
            <p className={styles.lead}>
              Belajar, berkembang, dan lebih siap menghadapi masa depan melalui
              pengalaman yang bermakna.
            </p>
            <div className={styles.valueGrid}>
              {values.map((item) => (
                <article key={item.title} className={styles.valueCard}>
                  <div className={styles.valueIcon}>{item.icon}</div>
                  <h3>{item.title}</h3>
                  <ul>
                    {item.items.map((value) => (
                      <li key={value}>{value}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.connect}`} id="contact">
          <div className={styles.container}>
            <div className={`${styles.sectionHead} ${styles.reveal}`}>
              <div className={styles.eyebrow}>
                Let&apos;s create the next learning journey
              </div>
              <h2>Start a meaningful journey with NEXPLORA.</h2>
              <p>
                Ceritakan kebutuhan sekolah atau keluarga Anda. Tim kami siap
                membantu merancang pengalaman belajar yang tepat.
              </p>
            </div>
            <div className={styles.contactLine}>
              <a
                className={`${styles.btn} ${styles.btnPrimary}`}
                href="https://wa.me/6281113057890"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp +62 811 1305 7890 ↗
              </a>
              <a
                className={`${styles.btn} ${styles.btnOutline}`}
                href="mailto:info@nexplora.co.id"
              >
                Email NEXPLORA
              </a>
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
                <a href="#explore">Explore</a>
                <a href="#explore">Prepare</a>
                <a href="#contact">Connect</a>
                <a href="#program">Program</a>
                <a href="#value">Value</a>
              </div>
            </div>
            <div>
              <h4>Get in touch</h4>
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
          <div className={styles.copyright}>
            <span>© NEXPLORA • Experiential Learning Partner</span>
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
        ✆
      </a>
    </div>
  );
}
