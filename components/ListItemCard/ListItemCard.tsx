import { useUI } from "@/context/UIContext/UIContext";
import { Icon } from "@/components/Icon/Icon";
import styles from "@/components/ListItemCard/ListItemCard.module.css";
import Avatar from "@/components/Avatar/Avatar";
import Button from "@/components/Button/Button";
import type { ListItemData } from "@/components/ListItemCard/type";

type ListItemCardProps = {
  mode: "message" | "notice" | "follow";
  data: ListItemData;
};

export default function ListItemCard({ mode, data }: ListItemCardProps) {
  const { formatRelativeTime } = useUI();

  const userName = data.sender?.userName || "システム通知";
  const avatarSrc = data.sender?.avatarSrc || "";
  const isFollowing = data.variant === "follow" ? data.isFollowing : false;

  const renderNoticeText = () => {
    switch (data.variant) {
      case "nice":
        return (
          <p className={styles.text}>
            <strong>{userName}</strong> さんがあなたの投稿にいいねしました
          </p>
        );
      case "comment":
        return (
          <div>
            <p className={styles.text}>
              <strong>{userName}</strong> さんがコメントしました
            </p>
            <p className={styles.subText}>「{data.commentText}」</p>
          </div>
        );
      case "follow":
        return (
          <p className={styles.text}>
            <strong>{userName}</strong> さんにフォローされました
          </p>
        );
      case "system":
        return <p className={styles.text}>{data.text}</p>;
      default:
        return null;
    }
  };

  return (
    <div className={styles.itemRow}>
      <div className={styles.itemWrap}>
        {mode === "message" || mode === "follow" ? (
          <Avatar src={avatarSrc} sizeVariant="medium" />
        ) : (
          <div className={styles.avatarWrap}>
            <span className={styles.iconBadge}>
              <Icon
                type={
                  data.variant === "follow"
                    ? "user"
                    : data.variant === "nice"
                    ? "heart"
                    : data.variant === "comment"
                    ? "comment"
                    : "info"
                }
                color="blue"
              />
            </span>
            <Avatar src={avatarSrc} sizeVariant="small" />
          </div>
        )}

        <div className={styles.textContent}>
          <div className={styles.left}>
            {mode === "notice" ? (
              renderNoticeText()
            ) : mode === "follow" ? (
              <span className={styles.userName}>{userName}</span>
            ) : (
              <>
                <span className={styles.userName}>{userName}</span>
                {data.variant === "comment" && (
                  <p className={styles.text}>{data.commentText}</p>
                )}
                {data.variant === "system" && (
                  <p className={styles.text}>{data.text}</p>
                )}
              </>
            )}
          </div>

          {mode === "follow" && data.variant === "follow" ? (
            <div
              className={styles.followAction}
              onClick={(e) => e.stopPropagation()}
            >
              <Button
                variant="default"
                className={`${styles.followBtn} ${
                  isFollowing ? styles.followingMode : styles.followMode
                }`}
                onClick={data.onFollowToggle}
              >
                {isFollowing ? "フォロー中" : "フォローする"}
              </Button>
            </div>
          ) : (
            <div className={styles.right}>
              <span className={styles.date}>
                {data.createdAt
                  ? formatRelativeTime(Date.parse(data.createdAt))
                  : ""}
              </span>
              {mode !== "notice" && data.unread > 0 && !data.read && (
                <span className={styles.batch}>{data.unread}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


