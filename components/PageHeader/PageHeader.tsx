import type { HeaderVariant } from "@/components/PageHeader/type";
import styles from "@/components/PageHeader/PageHeader.module.css";
import { Icon } from "@/components/Icon/Icon";

type PageHeaderProps = {
  title: string;
  variant?: HeaderVariant;
  handleSubmit?: () => void;
};

export default function PageHeader({
  title,
  variant,
  handleSubmit,
}: PageHeaderProps) {
  const renderVariantContent = (currentVariant: HeaderVariant) => {
    switch (currentVariant) {
      case "post":
        return (
          <button
            type="button"
            className={styles.postButton}
            onClick={handleSubmit}
          >
            投稿
          </button>
        );
      case "message":
        return (
          <button
            type="button"
            onClick={handleSubmit}
            className={styles.iconButton}
          >
            <Icon type="memo" />
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <header className={styles.header}>
      <h1>{title}</h1>
      {variant && renderVariantContent(variant)}
    </header>
  );
}
