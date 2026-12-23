"use client";

import HeaderBg from "@/components/HeaderBg/HeaderBg";
import PageHeader from "@/components/PageHeader/PageHeader";
import BackButton from "@/components/BackButton/BackButton";
import Button from "@/components/Button/Button";
import styles from "@/screens/Signup/Signup.module.css";
import Privacy from "@/screens/Privacy/Privacy";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { useEffect, useState } from "react";
import AuthError from "@/components/Auth/AuthError/AuthError";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";
import { useAuth } from "@/context/AuthContext/AuthContext";


export default function Signup() {

  const { setScreen } = useScreen();
  const { serverError, setServerError } = useAuth();

  const { isGoogleLoading, handleGoogleAuth } = useGoogleAuth(setServerError);

  useEffect(() => {
    return ()  =>   setServerError(null);
  },[setServerError])

  return (
    <div className="wrapper">
      <HeaderBg />
      <div className="inner">
        <BackButton onBack={() => setScreen("start")} />

        {serverError && ( <AuthError message={serverError} />)}

        <PageHeader title="以下から、新規登録" />

        <div className={styles.flex}>
          <Button
            variant="googleSignup"
            size="large"
            onClick={handleGoogleAuth}
            disabled={isGoogleLoading}
          >
            {isGoogleLoading ? "処理中..." : "Googleで新規登録"}
          </Button>
          <Button
            variant="emailSignup"
            size="large"
            onClick={() => setScreen("emailSignup")}
            disabled={isGoogleLoading}
          >
            メールアドレスで新規登録
          </Button>
        </div>

        <div className={styles.alreadyMember}>
          すでにメンバーですか？
          <button type="button" onClick={() => setScreen("login")}>
            ログイン
          </button>
        </div>

        <Privacy />

      </div>
    </div>
  );
}
