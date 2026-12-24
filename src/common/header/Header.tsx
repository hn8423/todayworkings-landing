import styles from "./Header.module.scss";
import TodayworkingsLogo from "../../assets/todayworkings_logo.svg?react";
import HeaderMenuIcon from "../../assets/icons/header_menu.svg?react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

interface NavEntry {
  readonly path: string;
  readonly label: string;
}

interface NavGroup {
  readonly title: string;
  readonly entries: readonly NavEntry[];
}

const AX_ENTRY: NavEntry = { path: "/ax", label: "안전관리 AX" };

const NAV_GROUPS: readonly NavGroup[] = [
  { title: "회사소개", entries: [{ path: "/about", label: "ABOUT" }] },
  {
    title: "서비스소개",
    entries: [
      { path: "/service", label: "오늘의작업장 기능" },
      { path: "/document", label: "현장서류 관리" },
      { path: "/sign", label: "서명 및 결재" },
      { path: "/backoffice", label: "백오피스 기능" },
      { path: "/pricing", label: "가격 안내" },
    ],
  },
  {
    title: "문의하기",
    entries: [
      { path: "/contact", label: "CONTACT" },
      { path: "/faq", label: "고객 센터" },
    ],
  },
];

const scrollToTop = () => window.scrollTo(0, 0);

const withActive = (base: string) =>
  ({ isActive }: { isActive: boolean }) =>
    isActive ? `${base} ${styles.active}` : base;

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleToggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleCloseMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleMobileNavigate = () => {
    scrollToTop();
    handleCloseMobileMenu();
  };

  return (
    <header className={styles.header_container}>
      <div className={styles.header_content}>
        {/* 로고 */}
        <Link
          to="/"
          className={styles.logo}
          aria-label="오늘의작업장 홈"
          onClick={scrollToTop}
        >
          <TodayworkingsLogo />
        </Link>

        {/* 네비게이션 메뉴 */}
        <nav className={styles.nav} aria-label="주 메뉴">
          <div className={styles.nav_item}>
            <NavLink
              to={AX_ENTRY.path}
              className={withActive(`${styles.nav_button} ${styles.nav_link}`)}
              onClick={scrollToTop}
            >
              {AX_ENTRY.label}
            </NavLink>
          </div>
          {NAV_GROUPS.map((group) => (
            <div key={group.title} className={styles.nav_item}>
              <div className={styles.nav_button}>{group.title}</div>
              <div className={styles.dropdown_menu}>
                {group.entries.map((entry) => (
                  <NavLink
                    key={entry.path}
                    to={entry.path}
                    className={withActive(styles.dropdown_button)}
                    onClick={scrollToTop}
                  >
                    {entry.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* 햄버거 메뉴 버튼 (모바일용) */}
        <button
          className={styles.mobile_menu_button}
          onClick={handleToggleMobileMenu}
          aria-label="메뉴 열기"
        >
          <HeaderMenuIcon />
        </button>
      </div>

      {/* 모바일 메뉴 오버레이 */}
      {isMobileMenuOpen && (
        <div
          className={styles.mobile_menu_overlay}
          onClick={handleCloseMobileMenu}
        />
      )}

      {/* 모바일 메뉴 */}
      <div
        className={`${styles.mobile_menu} ${
          isMobileMenuOpen ? styles.mobile_menu_open : ""
        }`}
      >
        <div className={styles.mobile_menu_header}>
          <TodayworkingsLogo />
          <button
            className={styles.mobile_menu_close}
            onClick={handleCloseMobileMenu}
            aria-label="메뉴 닫기"
          >
            ✕
          </button>
        </div>

        <nav className={styles.mobile_nav} aria-label="모바일 메뉴">
          {[{ title: "AX", entries: [AX_ENTRY] }, ...NAV_GROUPS].map((group) => (
            <div key={group.title} className={styles.mobile_nav_section}>
              <div className={styles.mobile_nav_title}>{group.title}</div>
              <div className={styles.mobile_nav_items}>
                {group.entries.map((entry) => (
                  <NavLink
                    key={entry.path}
                    to={entry.path}
                    className={withActive(styles.mobile_nav_item)}
                    onClick={handleMobileNavigate}
                  >
                    {entry.label}
                  </NavLink>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
}
