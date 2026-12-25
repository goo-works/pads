"use client";

import styles from "@/components/DescriptionField/DescriptionField.module.css";

type DescriptionFieldProps = {
  value: string;
  maxLength: number;
  disabled: boolean;
  onChange: (value: string) => void;
};

export default function DescriptionField({
  value,
  maxLength,
  disabled,
  onChange,
}: DescriptionFieldProps) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>クリップについて</h2>

      <div className={styles.textareaWrapper}>
        <textarea
          className={styles.textarea}
          placeholder="このクリップについて自由に書いてください。"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          maxLength={maxLength}
          disabled={disabled}
        />

        <span className={styles.characterCount}>
          <span className={value.length >= maxLength ? styles.red : ""}>
            {value.length}
          </span>{" "}
          / {maxLength}
        </span>
      </div>
    </div>
  );
}
