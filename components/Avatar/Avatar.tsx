import styles from '@/components/Avatar/Avatar.module.css';

export const defaultIcon = '/assets/default/default-icon.png';

type AvatarProps = {
  src?: string | null;
  sizeVariant: 'small' | 'medium' | 'large';
  profileAvatar?: boolean
};

function Avatar({ src, sizeVariant, profileAvatar = false }: AvatarProps) {

  const sizeContent = () => {
  
    switch (sizeVariant) {
      case "small" :
        return styles.small
      case "medium" :
        return styles.medium
      case "large" :
        return styles.large
      default :
        return styles.small
    }
  }

  return (
    <div 
      className={`${styles.avatar} ${profileAvatar ? styles.profileAvatar : ""}  ${sizeContent()}`} 
    >
    <img
      src={src || defaultIcon}
      alt="ユーザーアバター"
      referrerPolicy="no-referrer"
      onError={(e) => {
        e.currentTarget.src = defaultIcon;
      }}
    />
    </div>
  );
}

export default Avatar;