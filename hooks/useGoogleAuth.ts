"use client";

import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { signInWithPopup } from "firebase/auth";
import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { auth, googleProvider } from "@/lib/firebase"

export const useGoogleAuth = (setServerError: React.Dispatch<React.SetStateAction<string | null>>) => {
  const [isGoogleLoading, setIsGoogleLoading] = useState<boolean>(false);
  const { setScreen } = useScreen();

  const handleGoogleAuth = async () => {
    setIsGoogleLoading(true);
    setServerError(null);

    try {
      await signInWithPopup(auth, googleProvider);
      setScreen("home");
    } catch (error: any) {

      if (error instanceof FirebaseError && error.code === "auth/popup-closed-by-user") {
        return;
      }
      setServerError("Googleログイン中にエラーが発生しました。")
    } finally {
      setIsGoogleLoading(false)
    }
  }

  return {
    isGoogleLoading,
    handleGoogleAuth,
  }

}