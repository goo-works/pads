import styles from "@/components/Avatar/Avatar.module.css";

export const defaultIcon = "/assets/default/default-icon.png";

type AvatarSize = "small" | "medium" | "large";

type AvatarProps = {
  src?: string | null;
  sizeVariant: AvatarSize;
  profileAvatar?: boolean;
};

const sizeClassMap: Record<AvatarSize, string> = {
  small: styles.small,
  medium: styles.medium,
  large: styles.large,
};

export default function Avatar({
  src,
  sizeVariant,
  profileAvatar = false,
}: AvatarProps) {
  return (
    <div
      className={`${styles.avatar} ${
        profileAvatar ? styles.profileAvatar : ""
      } ${sizeClassMap[sizeVariant]}`}
    >
      <img
        src={src || defaultIcon}
        alt="ユーザーアバター"
        referrerPolicy="no-referrer"
        onError={(e) => {
          if (!e.currentTarget.src.endsWith(defaultIcon)) {
            e.currentTarget.src = defaultIcon;
          }
        }}
      />
    </div>
  );
}

