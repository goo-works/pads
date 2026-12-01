"use client";
import { useState } from "react";
import styles from '@/components/Auth/AuthGuardModal/AuthGuardModal.module.css'
import Button from "@/components/Button/Button";
import { useScreen } from "@/context/ScreenContext/ScreenContext";


type AuthGuardModalProps = {
  isOpen: boolean;
  onClose: () => void
}

export default function AuthGuardModal(  { isOpen, onClose } : AuthGuardModalProps ) {

  const { setScreen } = useScreen();

  if(!isOpen) return null;

  const handleNavigate = (screenName: "select" | "login") => {
    setScreen(screenName);
    onClose();
  };

  return (
    <div className={styles.overlay} onClick={onClose}>


      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>

        <div className={styles.content}>

          <h2 className={styles.title}>ログインが必要です</h2>
          <p className={styles.description}>
            この機能を使うには、<br />
            新規アカウント作成またはログインが必要です。
          </p>


        </div>

        <div className={styles.buttonGroup}>
          <Button 
          variant="emailSignup" 
          onClick={() => handleNavigate("select")}
          size="large"
          >
            新規アカウント作成
          </Button>
          <Button 
          variant="login" 
          onClick={() => handleNavigate("login")}
          size="large"
          >
            ログインする
          </Button>
        </div>

      </div>
    </div>
  )
}