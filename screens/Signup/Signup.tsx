"use client";

import HeaderBg from "@/components/HeaderBg/HeaderBg";
import PageHeader from "@/components/PageHeader/PageHeader";
import BackButton from "@/components/BackButton/BackButton";
import Button from "@/components/Button/Button";
import styles from "@/screens/Signup/Signup.module.css";
import Privacy from "@/screens/Privacy/Privacy";
import EmailSignForm from '@/components/Auth/EmailSignupForm/EmailSignupForm';
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { useEffect, useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth , googleProvider } from "@/lib/firebase"
import AuthError from "@/components/Auth/AuthError/AuthError";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";
import { useAuth } from "@/context/AuthContext/AuthContext";

type SignupStep = "select" | "emailSignup";

export default function Signup() {

  const { setScreen } = useScreen();
  const [step, setStep] = useState<SignupStep>("select");
  const { serverError, setServerError } = useAuth();

  const { isGoogleLoading, handleGoogleAuth } = useGoogleAuth(setServerError);

  const handleBack = () => {
    if(step !== "select") {
      setStep("select");
    } else {
      setScreen("start");
    }
  }

  useEffect(() => {
    return ()  =>   setServerError(null);
  },[step])

  return (
    <div className="wrapper">
      <HeaderBg />
      <div className="inner">
        <BackButton onBack={handleBack} />

        {serverError && (
        <AuthError message={serverError} />
        )}

        {step === "select" && (
          <>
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
                onClick={() => setStep("emailSignup")}
              >
                メールアドレスで新規登録
              </Button>
            </div>
            <div className={styles.alreadyMember}>
              すでにメンバーですか？
              <button type="button" onClick={() => setScreen('login')}>
                ログイン
              </button>
            </div>
          </>
        )}

        {step === "emailSignup" && (
          <>
            <PageHeader title="メールアドレスでアカウントを作成する" />
            <p className="normalText">
              アカウントを作成するには、有効なメールアドレス及び、8桁以上のパスワードを入力してください。
            </p>
            <EmailSignForm 
            onClose={handleBack}
            />
          </>
        )}

        <Privacy />
      </div>
    </div>
  );
}
