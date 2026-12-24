import { useEffect, useRef, useState } from "react";
import styles from "./ScrollAnimationContainer.module.scss";

export const ScrollAnimationContainer = ({
  children,
  desktopWidth,
}: {
  children: React.ReactNode;
  /** 넓은 화면에서만 쓰는 칸 너비. 1024px 이하에서는 CSS 가 100% 로 편다. */
  desktopWidth?: string;
}) => {
  const [isMounted, setIsMounted] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // 클라이언트 사이드에서만 실행되도록 보장
  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [isMounted]);

  const sizing = desktopWidth ? styles.sized : "";
  const style = desktopWidth
    ? ({ "--desktop-width": desktopWidth } as React.CSSProperties)
    : undefined;

  // 서버 사이드 렌더링 시에는 애니메이션 없이 표시
  if (!isMounted) {
    return (
      <div className={`${styles.container} ${sizing}`} style={style}>
        {children}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`${styles.container} ${sizing} ${
        isVisible ? styles.visible : ""
      }`}
      style={style}
    >
      {children}
    </div>
  );
};
