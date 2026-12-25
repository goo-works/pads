"use client";

import styles from "@/components/SearchForm/SearchForm.module.css";
import { Icon } from "@/components/Icon/Icon";

type SearchFormProps = {
  inputField: string;
  setInputField: React.Dispatch<React.SetStateAction<string>>;
  placeholder: string;
};

export default function SearchForm({
  inputField,
  setInputField,
  placeholder,
}: SearchFormProps) {
  return (
    <div className={styles.search}>
      <span className={styles.searchIcon}>
        <Icon type="search" />
      </span>
      <input
        type="text"
        placeholder={placeholder}
        value={inputField}
        onChange={(e) => setInputField(e.target.value)}
      />
      {inputField && (
        <button
          type="button"
          className={styles.clearButton}
          aria-label="検索文字をクリア"
          onClick={() => setInputField("")}
        >
          ×
        </button>
      )}
    </div>
  );
}
