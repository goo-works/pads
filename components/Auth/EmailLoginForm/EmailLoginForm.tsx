"use client";

import styles from "@/components/Auth/EmailLoginForm/EmailLoginForm.module.css";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { useGoogleAuth } from "@/hooks/useGoogleAuth";
import FormInput from "@/components/Auth/FormInput/FormInput";
import Button from "@/components/Button/Button";
import { GoogleLogin } from "@/components/Auth/GoogleLogin/GoogleLogin";
import { useAuth } from "@/context/AuthContext/AuthContext";

const formSchema = z.object({
  email: z
    .email({ message: "正しいメールアドレスの形式で入力してください" })
    .min(1, { message: "メールアドレスは必須です" }),
  password: z
    .string()
    .min(1, { message: "パスワードを入力してください" })
    .min(12, { message: "12文字以上のパスワードを入力してください" })
    .max(20, { message: "20文字以下のパスワードにしてください" }),
});

type FormValues = z.infer<typeof formSchema>;

export default function EmailLoginForm() {
  const { setServerError } = useAuth();
  const { setScreen } = useScreen();
  const { isGoogleLoading, handleGoogleAuth } = useGoogleAuth(setServerError);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onBlur",
  });

  const inputFields: {
    name: keyof FormValues;
    type: "text" | "email" | "password";
    placeholder: string;
  }[] = [
    { name: "email", type: "email", placeholder: "メールアドレス" },
    { name: "password", type: "password", placeholder: "パスワード" },
  ];

  const handleLoginSubmit = async (data: FormValues) => {
    setServerError(null);

    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);

      reset();
      setScreen("home");
    } catch (error: unknown) {
      const code = (error as { code?: string })?.code;
      if (code === "auth/email-already-in-use") {
        setServerError("このメールアドレスは既に登録されています。");
      } else if (code === "auth/invalid-credential") {
        setServerError("メールアドレスまたは、パスワードが間違っています。");
      } else {
        setServerError(
          "ログイン処理中にエラーが発生しました。時間をおいて再度お試しください。"
        );
      }
    }
  };

  const isLoading = isGoogleLoading || isSubmitting;

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit(handleLoginSubmit)}>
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
          disabled={isLoading}
        >
          {isSubmitting ? "ログイン中..." : "ログイン"}
        </Button>

        <GoogleLogin googleLogin={handleGoogleAuth} />
      </form>
    </div>
  );
}

