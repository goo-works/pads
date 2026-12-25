"use client";

import { useEffect, useState } from "react";
import styles from "@/components/LoadingScreen/LoadingScreen.module.css";

type LoadingScreenProps = {
  label?: string;
  onComplete?: () => void;
  duration?: number;
};

export default function LoadingScreen({
  label = "LOADING ASSETS...",
  onComplete,
  duration = 2000,
}: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervalMs = 20;
    const step = 100 / (duration / intervalMs);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          if (onComplete) {
            setTimeout(onComplete, 200);
          }
          return 100;
        }
        return next;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [duration, onComplete]);

  const roundedProgress = Math.min(100, Math.round(progress));

  return (
    <div className={styles.root}>

      <div className={styles.container}>

        <div className={`${styles.bg} unselectable`}>

          <div className={`${styles.dots} ${styles.dotsTopLeft}`}></div>
          <div className={`${styles.dots} ${styles.dotsTopRight}`}></div>
          <div className={`${styles.dots} ${styles.dotsBottomLeft}`}></div>
          <div className={`${styles.dots} ${styles.dotsBottomRight}`}></div>

          <div className={styles.grid}>
            <div></div>
          </div>

        </div>

        <div className={styles.square}>
          <div className={styles.ripple1}></div>
          <div className={styles.ripple2}></div>
        </div>


        <div className={styles.circle}></div>

          <div className={styles.progress}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={styles.threeLine}>
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className={`${styles.logoWrapper} unselectable`}>

            <div className={styles.logo}>
              <img src="/assets/logo/logo.svg" alt="PADS ロゴ" draggable="false" />
            </div>

            <div className={styles.textLogo}>
              <img src="/assets/logo/text-logo.svg" alt="PADS" draggable="false" />
            </div>

            <div className={styles.progressRow}>
              <div className={styles.progressTrack}>
                <div
                  className={styles.progressFill}
                  style={{ width: `${roundedProgress}%` }}
                />
              </div>
            </div>

            <p className={styles.statusLabel}>{label}</p>


          </div>

      </div>

      </div>
  );
}
