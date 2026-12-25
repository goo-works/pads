"use client";

import styles from "@/components/TagField/TagField.module.css";

type TagFieldProps = {
  value: string;
  count: number;
  maxCount: number;
  disabled: boolean;
  onChange: (value: string) => void;
};

export default function TagField({
  value,
  count,
  maxCount,
  disabled,
  onChange,
}: TagFieldProps) {
  return (
    <div className={styles.section}>
      <h2 className={styles.title}>
        タグ<span>(半角スペース区切り)</span>
      </h2>

      <div className={styles.tagFieldWrapper}>
        <input
          className={styles.tagField}
          type="text"
          placeholder="動画編集 クリエーター Shorts"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
        />

        <span className={styles.characterCount}>
          <span className={count >= maxCount ? styles.red : ""}>{count}</span> /{" "}
          {maxCount}
        </span>
      </div>
    </div>
  );
}
