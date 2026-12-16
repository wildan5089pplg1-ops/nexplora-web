'use client';

import Image from "next/image";
import { useRef, useState } from "react";
import styles from "../app/page.module.css";

type PrepareStage = {
  num: string;
  title: string;
  desc: string;
  image: string;
  alt: string;
  layerTag: string;
  modules: string[];
  alignRight?: boolean;
};

const PREPARE_STAGES: PrepareStage[] = [
  {
    num: "01",
    title: "Future Education Pathway",
    desc: "Mengeksplorasi pilihan studi, universitas, persyaratan pendaftaran, dan peluang beasiswa agar siswa menemukan jalur yang tepat.",
    image: "/prepare-pathway.jpg",
    alt: "Future Education Pathway",
    layerTag: "LAYER 01 // PATHWAY",
    modules: [
      "Pilihan Studi & Jurusan",
      "Pemetaan Universitas",
      "Syarat & Peluang Beasiswa",
    ],
    alignRight: true,
  },
  {
    num: "02",
    title: "Global Readiness",
    desc: "Mengembangkan wawasan lintas budaya, kemandirian, komunikasi, dan kemampuan beradaptasi sebelum melangkah ke jenjang internasional.",
    image: "/prepare-global.jpg",
    alt: "Global Readiness",
    layerTag: "LAYER 02 // READINESS",
    modules: [
      "Wawasan Lintas Budaya",
      "Kemandirian & Komunikasi",
      "Adaptasi Lingkungan Global",
    ],
    alignRight: false,
  },
  {
    num: "03",
    title: "Study Abroad Preparation",
    desc: "Pendampingan menyeluruh mulai dari persiapan aplikasi universitas, kelengkapan dokumen, pengurusan visa, hingga kesiapan keberangkatan.",
    image: "/prepare-study.jpg",
    alt: "Study Abroad Preparation",
    layerTag: "LAYER 03 // DEPARTURE",
    modules: [
      "Aplikasi Universitas",
      "Dokumen & Pengurusan Visa",
      "Briefing Keberangkatan",
    ],
    alignRight: true,
  },
];

export default function PrepareExplodedView() {
  const [exploded, setExploded] = useState(true);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  const handleMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    el.style.setProperty("--exp-rx", `${(-ny * 9).toFixed(2)}deg`);
    el.style.setProperty("--exp-ry", `${(nx * 12).toFixed(2)}deg`);
  };

  const handleLeave = (idx: number) => {
    setHoveredIdx((prev) => (prev === idx ? null : prev));
    const el = cardRefs.current[idx];
    if (!el) return;
    el.style.setProperty("--exp-rx", exploded ? "4deg" : "0deg");
    el.style.setProperty("--exp-ry", exploded ? "-6deg" : "0deg");
  };

  return (
    <section
      className={`${styles.section} ${styles.prepareSection}`}
      id="prepare"
    >
      <div className={styles.container}>
        <div className={`${styles.sectionBrandBar} ${styles.reveal}`}>
          <div>
            <span className={styles.sectionOrangeDisplay}>PREPARE</span>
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

        <div className={`${styles.prepareHeaderRow} ${styles.reveal}`}>
          <div>
            <h2 className={styles.prepareSubHeadline}>
              Menentukan Pilihan Pendidikan dengan Lebih Terarah
              <span className={styles.sectionHeadlineEn}>
                Make Informed Education Choices
              </span>
            </h2>
            <p className={styles.lead}>
              PREPARE membantu siswa dan keluarga mengeksplorasi peluang
              pendidikan internasional serta mempersiapkan langkah berikutnya
              dengan lebih percaya diri.
              <span className={styles.sectionLeadEn}>
                PREPARE helps students and families explore international
                education opportunities and prepare for their next steps with
                confidence.
              </span>
            </p>
          </div>

          <button
            type="button"
            className={`${styles.explodeToggleBtn} ${
              exploded ? styles.explodeToggleBtnActive : ""
            }`}
            onClick={() => setExploded((prev) => !prev)}
            aria-pressed={exploded}
          >
            <span className={styles.explodeToggleDot} />
            {exploded ? "Exploded View: Aktif" : "Aktifkan Exploded View"}
          </button>
        </div>

        <div className={styles.prepareZigzagList}>
          {PREPARE_STAGES.map((stage, idx) => {
            const isExploded = exploded || hoveredIdx === idx;
            return (
              <article
                key={stage.num}
                className={`${styles.prepareZigzagRow} ${
                  stage.alignRight
                    ? styles.prepareZigzagTextFirst
                    : styles.prepareZigzagMediaFirst
                } ${styles.reveal}`}
              >
                <div className={styles.prepareZigzagCopy}>
                  <span className={styles.prepareStageBadge}>
                    {stage.num} · PREPARE
                  </span>
                  <h3>{stage.title}</h3>
                  <p>{stage.desc}</p>
                  <div className={styles.preparePills}>
                    {stage.modules.map((mod) => (
                      <span key={mod}>{mod}</span>
                    ))}
                  </div>
                </div>

                <div
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={`${styles.prepareExplodedCardViewport} ${
                    isExploded ? styles.prepareExplodedOn : ""
                  }`}
                  onPointerEnter={() => setHoveredIdx(idx)}
                  onPointerMove={(e) => handleMove(idx, e)}
                  onPointerLeave={() => handleLeave(idx)}
                >
                  <div className={styles.explodedMiniAssembly}>
                    {/* Layer 1: Blueprint backplate */}
                    <div
                      className={styles.explodedLayerGrid}
                      aria-hidden="true"
                    >
                      <span className={styles.explodedAxisLabel}>
                        {stage.layerTag}
                      </span>
                      <span className={styles.explodedCoord}>Z -50PX</span>
                    </div>

                    {/* Layer 2: Photo plate */}
                    <div className={styles.explodedLayerMedia}>
                      <Image
                        src={stage.image}
                        alt={stage.alt}
                        fill
                        sizes="(max-width: 900px) 100vw, 42vw"
                        className={styles.cover}
                      />
                      <div
                        className={styles.explodedMediaTint}
                        aria-hidden="true"
                      />
                    </div>

                    {/* Layer 3: Floating stage identity tag */}
                    <div className={styles.explodedLayerTag}>
                      <span
                        className={styles.explodedConnectorLine}
                        aria-hidden="true"
                      />
                      <small>STAGE {stage.num} · Z +55PX</small>
                      <strong>{stage.title}</strong>
                    </div>

                    {/* Layer 4: Floating breakdown checklist */}
                    <div className={styles.explodedLayerSpec}>
                      <span className={styles.explodedSpecEyebrow}>
                        KOMPONEN PERSIAPAN
                      </span>
                      <ul>
                        {stage.modules.map((mod) => (
                          <li key={mod}>{mod}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
