'use client';

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "../app/page.module.css";

type SupportItem = {
  num: string;
  title: string;
  desc: string;
  descEn: string;
  image: string;
  alt: string;
};

const SUPPORT_ITEMS: SupportItem[] = [
  {
    num: "01",
    title: "Education Pathway Guidance",
    desc: "Kami membantu siswa dan keluarga memetakan pilihan studi, jurusan, universitas, serta jalur pendidikan internasional yang paling sesuai dengan minat, bakat, dan tujuan masa depan.",
    descEn:
      "We help students and families map out study options, majors, universities, and international education pathways that best fit their interests, talents, and future goals.",
    image: "/prepare-pathway.jpg",
    alt: "Pilihan dan jalur pendidikan internasional",
  },
  {
    num: "02",
    title: "Application Support",
    desc: "Tim kami mendampingi seluruh proses aplikasi mulai dari penyusunan dokumen, esai, dan portofolio hingga persyaratan administrasi, tenggat waktu, dan komunikasi dengan institusi tujuan.",
    descEn:
      "Our team supports the entire application process, from preparing documents, essays, and portfolios to administrative requirements, deadlines, and communication with target institutions.",
    image: "/prepare-study.jpg",
    alt: "Pendampingan proses aplikasi dan dokumen studi",
  },
  {
    num: "03",
    title: "Pre-departure Preparation",
    desc: "Persiapan keberangkatan mencakup briefing visa, akomodasi, asuransi, serta pembekalan budaya dan praktis agar siswa percaya diri beradaptasi di lingkungan baru.",
    descEn:
      "Pre-departure preparation covers visa briefings, accommodation, insurance, and cultural and practical guidance so students can adapt confidently to their new environment.",
    image: "/prepare-global.jpg",
    alt: "Persiapan keberangkatan dan adaptasi budaya",
  },
];

export default function PrepareExplodedView() {
  const [preview, setPreview] = useState<SupportItem | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    if (!preview) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [preview]);

  const handleMove = (idx: number, e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRefs.current[idx];
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5;
    el.style.setProperty("--prep-rx", `${(-ny * 7).toFixed(2)}deg`);
    el.style.setProperty("--prep-ry", `${(nx * 9).toFixed(2)}deg`);
    el.style.setProperty("--prep-px", `${(nx * 16).toFixed(2)}px`);
    el.style.setProperty("--prep-py", `${(ny * 16).toFixed(2)}px`);
  };

  const handleLeave = (idx: number) => {
    const el = cardRefs.current[idx];
    if (!el) return;
    el.style.setProperty("--prep-rx", "0deg");
    el.style.setProperty("--prep-ry", "0deg");
    el.style.setProperty("--prep-px", "0px");
    el.style.setProperty("--prep-py", "0px");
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
        </div>

        <h3 className={`${styles.prepareSupportHeading} ${styles.reveal}`}>
          <span>Dukungan Kami</span>
          <span className={styles.prepareSupportDivider} aria-hidden="true">
            |
          </span>
          <span className={styles.prepareSupportHeadingEn}>Our Support</span>
        </h3>

        <div className={styles.prepareSupportList}>
          {SUPPORT_ITEMS.map((item, idx) => (
            <article
              key={item.title}
              style={{ transitionDelay: `${idx * 70}ms` }}
              className={`${styles.prepareSupportRow} ${
                idx === 1 ? styles.prepareSupportRowReverse : ""
              } ${styles.reveal}`}
            >
              <div className={styles.prepareSupportCopy}>
                <h4>{item.title}</h4>
                <p>
                  {item.desc}
                  <span className={styles.prepareSupportDescEn}>
                    {item.descEn}
                  </span>
                </p>
              </div>

              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className={styles.prepareSupportMedia}
                onPointerMove={(e) => handleMove(idx, e)}
                onPointerLeave={() => handleLeave(idx)}
              >
                <span
                  className={styles.prepareSupportGlow}
                  aria-hidden="true"
                />
                <button
                  type="button"
                  className={styles.prepareSupportFrame}
                  onClick={() => setPreview(item)}
                  aria-label={`Perbesar foto ${item.title}`}
                >
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 42vw"
                    className={styles.prepareSupportImg}
                  />
                  <span
                    className={styles.prepareSupportShine}
                    aria-hidden="true"
                  />
                  <span className={styles.prepareSupportNumber} aria-hidden="true">
                    {item.num}
                  </span>
                  <span className={styles.prepareSupportZoom} aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="17" height="17" fill="none">
                      <path
                        d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {preview && (
        <div
          className={styles.photoLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={preview.title}
          onClick={() => setPreview(null)}
        >
          <button
            type="button"
            className={styles.photoLightboxClose}
            onClick={() => setPreview(null)}
            aria-label="Tutup foto"
          >
            ×
          </button>
          <div
            className={`${styles.photoLightboxFrame} ${styles.prepareLightboxFrame}`}
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={preview.image}
              alt={preview.alt}
              fill
              sizes="90vw"
              className={styles.photoLightboxImg}
            />
          </div>
        </div>
      )}
    </section>
  );
}
