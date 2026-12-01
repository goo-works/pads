"use client";
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useScreen } from '@/context/ScreenContext/ScreenContext';
import { z } from "zod";
import { zodResolver } from '@hookform/resolvers/zod';
import { auth, googleProvider } from '@/lib/firebase';
import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth";
import FormInput from '@/components/Auth/FormInput/FormInput';
import AuthError from '@/components/Auth/AuthError/AuthError';
import Button from '@/components/Button/Button';
import styles from '@/components/Auth/EmailLoginForm/EmailLoginForm.module.css';
import { GoogleLogin } from '../GoogleLogin/GoogleLogin';

const formSchema = z.object({
  email: z
    .email({ message: "正しいメールアドレスの形式で入力してください" })
    .min(1, { message: "メールアドレスは必須です" }),
  password: z.string().min(12, { message: "パスワードは12文字以上必要です" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function EmailLoginForm() {
  const { setScreen } = useScreen();
  const [loading, setLoading] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const inputFields: { name: keyof FormValues; type: "text" | "email" | "password"; placeholder: string }[] = [
    { name: "email", type: "email", placeholder: "メールアドレス" },
    { name: "password", type: "password", placeholder: "パスワード" },
  ];

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, data.email, data.password);
      reset();
      setScreen("home");
    } catch (error: any) {
      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/user-not-found" ||
        error.code === "auth/wrong-password"
      ) {
        setServerError("メールアドレスまたはパスワードが正しくありません。");
      } else {
        setServerError("ログイン処理中にエラーが発生しました。時間をおいて再度お試しください。");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setServerError(null);
    try {
      setLoading(true); 
      await signInWithPopup(auth, googleProvider);
      setScreen("home");
    } catch (error: any) {
      setServerError("Googleログイン中にエラーが発生しました。");
    } finally {
      setLoading(false);
    }
  };

  const email = watch("email");
  const password = watch("password");
  const isFilled = !!email && !!password;

  return (
    <>
      {serverError && <AuthError message={serverError} />}

      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        {inputFields.map((field) => (
          <FormInput
            key={field.name}
            type={field.type}
            placeholder={field.placeholder}
            error={errors[field.name]?.message}
            {...register(field.name)}
          />
        ))}

        <Button
          type="submit"
          variant="login"
          size="large"
          disabled={!isFilled || loading}
        >
          {loading ? "ログイン中..." : "ログイン"}
        </Button>

        <GoogleLogin googleLogin={handleGoogleSignup} />
      </form>
    </>
  );
}
