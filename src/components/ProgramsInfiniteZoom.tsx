'use client';

import Image from "next/image";
import { useState } from "react";
import styles from "../app/page.module.css";

type ProgramPillar = {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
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
    desc: "Memberikan pengalaman belajar melalui perjalanan edukatif di Indonesia maupun luar negeri yang terstruktur dan bermakna.",
    highlights: [
      "Learning Immersion",
      "Thematic Learning Journey",
      "Academic Event Support",
    ],
    image: "/program-explore.jpg",
    alt: "Siswa mengeksplorasi pembelajaran — Explore",
    href: "#explore",
  },
  {
    id: "prepare",
    title: "PREPARE",
    subtitle: "Grow for the Future",
    desc: "Mendampingi siswa dan orang tua merencanakan jalur pendidikan lanjutan serta kesiapan menghadapi lingkungan global.",
    highlights: [
      "Future Education Pathway",
      "Global Readiness",
      "Study Abroad Preparation",
    ],
    image: "/program-prepare-bali.jpg",
    alt: "Perencanaan jalur pendidikan — Prepare",
    href: "#prepare",
  },
  {
    id: "connect",
    title: "CONNECT",
    subtitle: "Build Connections Across Cultures",
    desc: "Membuka peluang kemitraan dan kolaborasi antara sekolah, universitas, komunitas, dan institusi pendidikan lintas negara.",
    highlights: [
      "School & Campus Visits",
      "Cultural Exchange",
      "Global Collaboration",
    ],
    image: "/program-connect.jpg",
    alt: "Kolaborasi lintas budaya — Connect",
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
            Kami Merancang Perjalanan Belajar yang Bermakna
          </h2>
          <p className={styles.programsLeadCopy}>
            Menghubungkan siswa dengan dunia pendidikan, industri, budaya, dan
            kehidupan nyata. Arahkan kursor atau klik kartu untuk memperbesar
            kedalaman gambar dan tipografi.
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
                <span className={styles.programPosterNumber} aria-hidden="true">
                  0{idx + 1}
                </span>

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
                  <p className={styles.zoomCardDesc}>{card.desc}</p>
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
          <strong>Bukan sekadar itinerary.</strong> Setiap program dimulai dari
          tujuan belajar yang jelas dan terukur.
        </p>
      </div>
    </section>
  );
}
