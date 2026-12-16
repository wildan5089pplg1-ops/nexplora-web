'use client';

import Image from "next/image";
import { useState } from "react";
import styles from "../app/page.module.css";

type ProgramPillar = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  descEn: string;
  focus: string;
  focusEn: string;
  highlights: string[];
  image: string;
  alt: string;
  href: string;
};

const PROGRAM_PILLARS: ProgramPillar[] = [
  {
    id: "explore",
    title: "EXPLORE",
    subtitle: "Experience Beyond the Classroom",
    desc: "Perjalanan edukasi yang menghubungkan pembelajaran dengan budaya, institusi pendidikan, industri, dan pengalaman dunia nyata.",
    descEn:
      "Educational journeys connecting learning with cultures, educational institutions, industries, and real-world experiences.",
    focus: "Eksplorasi, paparan, dan pembelajaran melalui pengalaman.",
    focusEn: "Exploration, exposure, and experiential learning.",
    highlights: [
      "Learning Immersion",
      "Thematic Learning Journey",
      "Academic Event Support",
    ],
    image: "/program-explore-card.jpg",
    alt: "Perahu di atas danau dikelilingi hutan — perjalanan edukatif EXPLORE",
    href: "#explore",
  },
  {
    id: "prepare",
    title: "PREPARE",
    subtitle: "Grow for the Future",
    desc: "Mendukung peserta dan keluarga dalam mengeksplorasi peluang serta mempersiapkan jalur pendidikan internasional.",
    descEn:
      "Supporting learners and families in exploring opportunities and preparing for international education pathways.",
    focus:
      "Eksplorasi jalur pendidikan, pengambilan keputusan, dan kesiapan masa depan.",
    focusEn:
      "Education pathway exploration, informed decision-making, and future readiness.",
    highlights: [
      "Future Education Pathway",
      "Global Readiness",
      "Study Abroad Preparation",
    ],
    image: "/program-prepare-card.jpg",
    alt: "Meja kerja dengan grafik dan kopi — perencanaan pendidikan PREPARE",
    href: "#prepare",
  },
  {
    id: "connect",
    title: "CONNECT",
    subtitle: "Build Connections Across Cultures",
    desc: "Membuka peluang pertukaran, kemitraan, dan kolaborasi antara sekolah, siswa, pendidik, dan institusi lintas negara.",
    descEn:
      "Creating opportunities for exchange, partnerships, and collaboration among schools, students, educators, and institutions across borders.",
    focus: "Kolaborasi, pertukaran, dan hubungan antarinstitusi.",
    focusEn: "Collaboration, exchange, and institutional relationships.",
    highlights: [
      "School & Campus Visits",
      "Cultural Exchange",
      "Global Collaboration",
    ],
    image: "/program-connect-card.jpg",
    alt: "Dua tangan menyusun potongan puzzle — kolaborasi CONNECT",
    href: "#connect",
  },
];

export default function ProgramsInfiniteZoom() {
  const [focusedIdx, setFocusedIdx] = useState<number | null>(null);

  return (
    <section
      className={`${styles.section} ${styles.programsSection}`}
      id="program"
    >
      <div className={styles.container}>
        <div className={`${styles.programsTopBar} ${styles.reveal}`}>
          <div className={styles.programsLogoTitle}>
            <span className={styles.programsCyanHeading}>Our Program</span>
            <Image
              src="/nexplora-logo-white-transparent.png"
              alt="NEXPLORA"
              width={170}
              height={56}
              className={styles.inlineSectionLogo}
            />
          </div>

          <h2 className={styles.programsSubHeadline}>
            Tiga Jalur Program. Satu Tujuan Pembelajaran.
            <span className={styles.sectionHeadlineEn}>
              Three Pathways. One Learning Purpose.
            </span>
          </h2>
          <p className={styles.programsLeadCopy}>
            Nexplora menghadirkan tiga pilar program yang saling melengkapi
            untuk mengeksplorasi, kesiapan masa depan, dan kolaborasi lintas
            budaya.
            <span className={styles.sectionLeadEn}>
              Nexplora offers three complementary program pillars designed to
              support exploration, future readiness, and cross-cultural
              collaboration.
            </span>
          </p>
        </div>

        <div className={styles.programCardsGrid}>
          {PROGRAM_PILLARS.map((card, idx) => {
            const isActive = focusedIdx === idx;
            return (
              <a
                key={card.id}
                href={card.href}
                className={`${styles.programZoomCard} ${
                  isActive ? styles.programZoomCardActive : ""
                }`}
                style={{ "--zoom-delay": `${idx * -1.6}s` } as React.CSSProperties}
                onMouseEnter={() => setFocusedIdx(idx)}
                onMouseLeave={() => setFocusedIdx(null)}
                onFocus={() => setFocusedIdx(idx)}
                onBlur={() => setFocusedIdx(null)}
              >
                <div className={styles.programCardMedia}>
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className={`${styles.cover} ${styles.zoomImgLayerBase}`}
                  />
                  <Image
                    src={card.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="(max-width: 900px) 100vw, 33vw"
                    className={`${styles.cover} ${styles.zoomImgLayerEcho}`}
                  />
                  <span className={styles.zoomReticle} aria-hidden="true" />
                </div>

                <div className={styles.programCardTextWrap}>
                  <span className={styles.programCardIndex}>
                    0{idx + 1} / 03
                  </span>
                  <h3 className={styles.zoomCardTitle}>{card.title}</h3>
                  <span className={styles.zoomCardSubtitle}>
                    {card.subtitle}
                  </span>
                  <p className={styles.zoomCardDesc}>
                    {card.desc}
                    <span className={styles.sectionLeadEn}>{card.descEn}</span>
                  </p>

                  <span className={styles.programCardFocusLabel}>
                    Fokus <span aria-hidden="true">|</span> <em>Focus</em>:
                  </span>
                  <p className={styles.programCardFocus}>
                    {card.focus}
                    <span className={styles.programCardFocusEn}>
                      {card.focusEn}
                    </span>
                  </p>

                  <ul className={styles.programCardList}>
                    {card.highlights.map((hl) => (
                      <li key={hl}>{hl}</li>
                    ))}
                  </ul>
                  <span className={styles.programCardCta}>
                    Jelajahi Program <span aria-hidden="true">↗</span>
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        <p className={styles.programsFooterNote}>
          Satu pendekatan pembelajaran yang terintegrasi, dirancang sesuai
          aspirasi pendidikan Anda.
          <span className={styles.sectionLeadEn}>
            One connected approach to learning-designed around your educational
            aspirations.
          </span>
        </p>
      </div>
    </section>
  );
}
