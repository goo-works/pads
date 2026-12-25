"use client";

import type { NavVariant } from "@/components/BottomNav/type";
import styles from "@/components/BottomNav/BottomNav.module.css";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { Icon } from "@/components/Icon/Icon";
import AuthGuardModal from "@/components/Auth/AuthGuardModal/AuthGuardModal";
import { useAuth } from "@/context/AuthContext/AuthContext";

const navArray = [
  {
    id: 1,
    variant: "home",
  },
  {
    id: 2,
    variant: "post",
  },
  {
    id: 3,
    variant: "message",
  },
  {
    id: 4,
    variant: "notice",
  },
  {
    id: 5,
    variant: "user",
  },
] satisfies {
  id: number;
  variant: NavVariant;
}[];

export default function BottomNav() {
  const { setScreen, isActive, setIsActive } = useScreen();
  const { isAuthenticated, isAuthModalOpen, setIsAuthModalOpen } = useAuth();

  const handleTabClick = (variant: NavVariant): boolean => {
    const protectedTabs: NavVariant[] = ["post", "message", "notice", "user"];

    if (protectedTabs.includes(variant) && !isAuthenticated) {
      setIsAuthModalOpen(true);
      return false;
    }
    return true;
  };

  const navScreen = (nav: NavVariant) => {
    const canNavigate = handleTabClick(nav);

    if (canNavigate) {
      setScreen(nav);
      setIsActive(nav);
    }
  };

  return (
    <>
      <nav className={styles.bottomNav}>
        <ul>
          {navArray.map((nav) => (
            <li
              key={nav.id}
              className={nav.variant === isActive ? styles.isActive : ""}
              onClick={() => navScreen(nav.variant)}
            >
              <Icon type={nav.variant} color="white" />
            </li>
          ))}
        </ul>
      </nav>

      {isAuthModalOpen && (
        <AuthGuardModal
          isOpen={isAuthModalOpen}
          onClose={() => setIsAuthModalOpen(false)}
        />
      )}
    </>
  );
}
