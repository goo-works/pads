"use client";

import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext/AuthContext";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import BackButton from "@/components/BackButton/BackButton";
import AuthError from "@/components/Auth/AuthError/AuthError";
import PageHeader from "@/components/PageHeader/PageHeader";
import EmailSignForm from "@/components/Auth/EmailSignupForm/EmailSignupForm";
import Privacy from "@/screens/Privacy/Privacy";

export default function EmailSignup() {
  const { setScreen } = useScreen();
  const { serverError, setServerError } = useAuth();

  useEffect(() => {
    return () => setServerError(null);
  }, [setServerError]);

  return (
    <div className="wrapper">
      <HeaderBg />

      <div className="inner">
        <BackButton onBack={() => setScreen("select")} />

        {serverError && <AuthError message={serverError} />}

        <PageHeader title="メールアドレスでアカウントを作成する" />
        <p className="normalText">
          アカウントを作成するには、有効なメールアドレス及び、12文字以上のパスワードを入力してください。
        </p>

        <EmailSignForm />

        <Privacy />
      </div>
    </div>
  );
}
