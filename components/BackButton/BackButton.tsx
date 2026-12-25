import styles from "@/components/BackButton/BackButton.module.css";

type BackButtonProps = {
  onBack: () => void;
};

export default function BackButton({ onBack }: BackButtonProps) {
  return (
    <button
      type="button"
      className={styles.backButton}
      aria-label="戻る"
      onClick={onBack}
    >
      <svg
        width="24"
        height="20"
        viewBox="0 0 30 26"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M12.7273 25.4545L0 12.7273L12.7273 0L14.9148 2.15909L5.90909 11.1648H29.233V14.2898H5.90909L14.9148 23.267L12.7273 25.4545Z"
          fill="white"
        />
      </svg>
    </button>
  );
}
