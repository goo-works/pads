"use client";

import type { ButtonVariant } from "@/components/Button/types";
import styles from "@/components/Button/Button.module.css";
import type { Screen } from "@/context/ScreenContext/types";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant: ButtonVariant;
  size?: "large";
  screen?: Screen;
  children: React.ReactNode;
};

export default function Button({
  variant,
  size,
  screen,
  children,
  className,
  onClick,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const { setScreen } = useScreen();

  const variantClassMap: Record<ButtonVariant, string> = {
    login: styles.login,
    guest: styles.guest,
    googleSignup: styles.googleSignup,
    emailSignup: styles.emailSignup,
    cancel: styles.cancel,
    default: "",
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (screen) {
      setScreen(screen);
    }
    if (onClick) {
      onClick(e);
    }
  };

  return (
    <button
      type={type}
      className={`${styles.button} ${variantClassMap[variant]} ${
        size === "large" ? styles.large : ""
      } ${className ?? ""}`}
      onClick={handleClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}


