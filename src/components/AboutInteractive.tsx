'use client';

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "../app/page.module.css";

type Pillar = {
  id: string;
  label: string;
  title: string;
  summary: string;
};

const PILLARS: Pillar[] = [
  {
    id: "goals",
    label: "Learning Goals",
    title: "Tujuan Belajar yang Terukur",
    summary:
      "Setiap perjalanan dirancang dari kurikulum dan target kompetensi peserta didik, bukan sekadar itinerary wisata.",
  },
  {
    id: "experiences",
    label: "Real Experiences",
    title: "Eksposur Dunia Nyata",
    summary:
      "Siswa berinteraksi langsung dengan sekolah, universitas, industri, budaya, dan masyarakat setempat.",
  },
  {
    id: "outcomes",
    label: "Meaningful Outcomes",
    title: "Dampak Jangka Panjang",
    summary:
      "Membangun kemandirian, perspektif global, kolaborasi, serta kesiapan menghadapi pendidikan lanjutan.",
  },
];

const DIFFERENCES = [
  {
    num: "01",
    tag: "PURPOSE",
    title: "Learning with Purpose",
    desc: "Program dirancang berdasarkan tema dan tujuan pembelajaran, bukan sekadar daftar destinasi.",
  },
  {
    num: "02",
    tag: "EXPOSURE",
    title: "Direct Exposure",
    desc: "Siswa melihat lingkungan pendidikan, budaya, dan dunia profesional secara langsung.",
  },
  {
    num: "03",
    tag: "PARTICIPATION",
    title: "Active Participation",
    desc: "Peserta terlibat dalam diskusi, pertukaran budaya, observasi, dan proyek kolaboratif.",
  },
  {
    num: "04",
    tag: "FLEXIBILITY",
    title: "Designed Around the School",
    desc: "Tema, durasi, destinasi, dan aktivitas disesuaikan dengan kebutuhan peserta didik.",
  },
];

export default function AboutInteractive() {
  const [activePillar, setActivePillar] = useState(0);
  const [activeWhy, setActiveWhy] = useState(0);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = photoRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${(-ny * 8).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${(nx * 10).toFixed(2)}deg`);
      el.style.setProperty("--px", `${(nx * 18).toFixed(2)}px`);
      el.style.setProperty("--py", `${(ny * 16).toFixed(2)}px`);
      el.style.setProperty("--gx", `${((nx + 0.5) * 100).toFixed(1)}%`);
      el.style.setProperty("--gy", `${((ny + 0.5) * 100).toFixed(1)}%`);
    });
  };

  const handlePointerLeave = () => {
    const el = photoRef.current;
    if (!el) return;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  const currentPillar = PILLARS[activePillar];

  return (
    <section className={styles.aboutSection} id="about">
      <div className={styles.container}>
        {/* Top Editorial About Block matching screenshot */}
        <div className={`${styles.aboutEditorial} ${styles.reveal}`}>
          <div className={styles.aboutLogoRow}>
            <span className={styles.aboutHeadingPrefix}>About</span>
            <Image
              src="/nexplora-logo-transparent.png"
              alt="NEXPLORA"
              width={185}
              height={62}
              className={styles.inlineSectionLogo}
            />
          </div>

          <span className={styles.eyebrow}>Experiential Learning Partner</span>
          <h2 className={styles.aboutOrangeTitle}>
            We Are More Than a Travel Provider
          </h2>

          <div className={styles.aboutLeadGrid}>
            <div className={styles.aboutParagraphs}>
              <p>
                NEXPLORA adalah mitra pengalaman belajar bagi sekolah, institusi
                pendidikan, siswa, dan keluarga yang ingin menghadirkan
                pembelajaran lebih luas dari ruang kelas.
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
            </div>

            <div className={styles.aboutInteractivePillars}>
              <div
                className={styles.miniPoints}
                role="tablist"
                aria-label="Pilar pembelajaran NEXPLORA"
              >
                {PILLARS.map((pillar, idx) => (
                  <button
                    key={pillar.id}
                    type="button"
                    role="tab"
                    aria-selected={activePillar === idx}
                    className={`${styles.miniPointBtn} ${
                      activePillar === idx ? styles.miniPointBtnActive : ""
                    }`}
                    onClick={() => setActivePillar(idx)}
                    onMouseEnter={() => setActivePillar(idx)}
                  >
                    <span>0{idx + 1}</span>
                    <strong>{pillar.label}</strong>
                  </button>
                ))}
              </div>

              <div className={styles.pillarSpotlight} role="tabpanel">
                <span className={styles.pillarSpotlightTag}>
                  {currentPillar.title}
                </span>
                <p>{currentPillar.summary}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Lower Split Block matching screenshot: Tall Why Photo left + Interactive Why List right */}
        <div className={styles.aboutWhySplit} id="why">
          <div
            ref={photoRef}
            className={`${styles.aboutWhyPhotoWrap} ${styles.reveal}`}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className={styles.aboutTiltPlane}>
              <div className={styles.aboutWhyPhoto}>
                <Image
                  src="/why.jpg"
                  alt="Kegiatan eksplorasi pendidikan NEXPLORA di Jewel Changi"
                  fill
                  sizes="(max-width: 900px) 100vw, 38vw"
                  className={styles.cover}
                />
                <div className={styles.aboutSpotlight} aria-hidden="true" />
              </div>
              <div className={styles.aboutWhyFloatingBadge}>
                <small>OUR APPROACH</small>
                <strong>Learning first. Destination follows.</strong>
              </div>
            </div>
          </div>

          <div className={`${styles.aboutWhyCopy} ${styles.reveal}`}>
            <span className={styles.eyebrow}>Why NEXPLORA</span>
            <h3 className={styles.aboutWhyTitle}>
              Because every journey should have a purpose
            </h3>
            <p className={styles.aboutWhyLead}>
              Purposeful learning, real-world exposure, active participation, and
              programs designed around your school.
            </p>

            <div className={styles.aboutWhyList}>
              {DIFFERENCES.map((item, idx) => {
                const isActive = activeWhy === idx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    className={`${styles.aboutWhyItem} ${
                      isActive ? styles.aboutWhyItemActive : ""
                    }`}
                    onClick={() => setActiveWhy(idx)}
                    onMouseEnter={() => setActiveWhy(idx)}
                  >
                    <span className={styles.aboutWhyItemNum}>
                      {item.num} / {item.tag}
                    </span>
                    <div className={styles.aboutWhyItemBody}>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
