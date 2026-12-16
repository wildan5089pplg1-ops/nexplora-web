'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import styles from '../app/page.module.css';

export default function IntroSplash() {
  const [hide, setHide] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t1 = window.setTimeout(() => setHide(true), reduce ? 200 : 2400);
    const t2 = window.setTimeout(() => setDone(true), reduce ? 350 : 3200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (done) return null;

  return (
    <div className={`${styles.introSplash} ${hide ? styles.introSplashHide : ''}`} aria-hidden="true">
      <div className={styles.introBg}>
        <div className={styles.introGrid} />
        <div className={styles.introBlob} />
        <div className={styles.introBlob} />
        <div className={styles.introBlob} />
        <div className={styles.introNoise} />
      </div>
      <div className={styles.introInner}>
        <p className={styles.introEyebrow}>
          <span className={styles.introEyebrowLine} />
          WELCOME TO
          <span className={styles.introEyebrowLine} />
        </p>
        <div className={styles.introLogoStage}>
          <div className={styles.introOrbit} />
          <div className={styles.introOrbit} />
          <div className={styles.introLogoCard}>
            <div className={styles.introCardBorder} />
            <div className={styles.introLogoGlow} />
            <Image
              src="/nexplora-logo-transparent.png"
              alt="NEXPLORA"
              width={420}
              height={145}
              priority
              className={styles.introLogo}
            />
            <div className={styles.introShine} />
          </div>
        </div>
        <p className={styles.introTag}>Experiential Learning Partner</p>
        <p className={styles.introSub}>
          <span>Explore</span>
          <i className={styles.introDot} />
          <span>Prepare</span>
          <i className={styles.introDot} />
          <span>Connect</span>
        </p>
        <div className={styles.introLine}>
          <span className={styles.introLineFill} />
        </div>
      </div>
    </div>
  );
}
