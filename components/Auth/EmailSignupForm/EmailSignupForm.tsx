"use client";
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useScreen } from '@/context/ScreenContext/ScreenContext';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { auth, googleProvider } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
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
  confirmPassword: z.string().min(1, { message: "確認用パスワードを入力してください" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "パスワードが一致しません",
  path: ["confirmPassword"],
});

type FormValues = z.infer<typeof formSchema>;

type EmailSignupFormProps = {
  onClose: () => void;
};

export default function EmailSignForm({ onClose }: EmailSignupFormProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const { setScreen } = useScreen();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const inputFields: { name: keyof FormValues; type: "text" | "email" | "password"; placeholder: string }[] = [
    { name: "email", type: "email", placeholder: "メールアドレス" },
    { name: "password", type: "password", placeholder: "パスワード" },
    { name: "confirmPassword", type: "password", placeholder: "確認用パスワード" },
  ];

  const onSubmit = async (data: FormValues) => {
    setServerError(null);
    try {
      setLoading(true);
      await createUserWithEmailAndPassword(auth, data.email, data.password);
      reset();
      setScreen("home");
      onClose();
    } catch (error: any) {
      if (error.code === "auth/email-already-in-use") {
        setServerError("このメールアドレスは既に登録されています。");
      } else {
        setServerError("登録処理中にエラーが発生しました。時間をおいて再度お試しください。");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    setServerError(null);
    try {
      setLoading(true); // ← 追加
      await signInWithPopup(auth, googleProvider);
      setScreen("home");
      onClose(); // ← 成功した時だけ閉じる！
    } catch (error: any) {
      setServerError("Googleログイン中にエラーが発生しました。");
    } finally {
      setLoading(false);
    }
  };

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
          variant="default"
          size="large"
          disabled={isSubmitting || loading}
        >
          {isSubmitting || loading ? "登録中..." : "登録"}
        </Button>

        <GoogleLogin googleLogin={handleGoogleSignup} />
      </form>
    </>
  );
}
