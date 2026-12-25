"use client";

import styles from "@/components/Auth/FormInput/FormInput.module.css";
import { motion } from "motion/react";

type FormInputProps = {
  type: "email" | "password" | "text";
  error?: string;
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">;

export default function FormInput({
  type,
  error,
  ...props
}: FormInputProps) {
  return (
    <div className={styles.formInputWrapper}>
      <input className={styles.formInput} type={type} {...props} />

      {error && (
        <motion.p
          className={styles.errorMessage}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
