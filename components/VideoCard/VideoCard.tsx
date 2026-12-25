"use client";

import styles from "@/components/VideoCard/VideoCard.module.css";
import type { PostInfo } from "@/types/post";
import { Icon } from "@/components/Icon/Icon";
import MoreOptionsBtn from "@/components/MoreOptionsBtn/MoreOptionsBtn";
import Avatar from "@/components/Avatar/Avatar";
import Tag from "@/components/Tag/Tag";
import TagFlexWrapper from "@/components/TagFlexWrapper/TagFlexWrapper";
import { useVideoCard } from "@/hooks/useVideoCard";
import { useAuth } from "@/context/AuthContext/AuthContext";
import { useUser } from "@/context/UserContext/UserContext";

type VideoCardProps = {
  post: PostInfo;
  onOpenComment: () => void;
};

const MAX_MORE_TEXT = 20;

export default function VideoCard({ post, onOpenComment }: VideoCardProps) {
  const { currentUser, users } = useUser();
  const { user: authUser, setIsAuthModalOpen } = useAuth();

  const activeUserId = currentUser?.userId || authUser?.userId;

  const {
    authorName,
    authorAvatar,
    thumbnailUrl,
    videoUrl,
    videoDuration,
    isLikedByMe,
    isMyPost,
    isView,
    isMenu,
    isPlaying,
    menuList,
    setIsView,
    setIsMenu,
    setIsPlaying,
    handleToggleLike,
  } = useVideoCard(post);

  const handleComment = () => {
    if(!activeUserId) {
      setIsAuthModalOpen(true);
      return false
    }
    onOpenComment()
  }

  return (
    <div className={styles.videoCardContainer}>
      <div
        className={styles.thumbnailBox}
        onClick={() => videoUrl && setIsPlaying(true)}
      >
        {isPlaying && videoUrl ? (
          <video
            src={videoUrl}
            className={styles.thumbnailImg}
            controls
            autoPlay
            playsInline
          />
        ) : (
          <>
            <img
              src={thumbnailUrl || ""}
              alt="Video Thumbnail"
              className={`${styles.thumbnailImg} ${styles.unselectable}`}
              draggable="false"
            />
            <span className={styles.timeBadge}>{videoDuration}</span>
          </>
        )}
      </div>

      <div className={styles.cardBody}>
        <div className={styles.userSection}>
          <div className={styles.userMain}>
            <Avatar src={authorAvatar} sizeVariant="medium" />
            <div className={styles.textGroup}>
              <span className={styles.userName}>{authorName}</span>
              <p className={`${styles.postText} ${isView ? styles.isView : ""}`}>
                {post.postDescription}
              </p>

              {!isView && post.postDescription.length >= MAX_MORE_TEXT && (
                <span className={styles.more} onClick={() => setIsView(true)}>
                  もっとみる
                </span>
              )}
            </div>
          </div>
        </div>

        <TagFlexWrapper>
          {post.postTags.map((tag, index) => (
            <Tag key={index} name={tag} />
          ))}
        </TagFlexWrapper>

        <div className={styles.actionBar}>
          <div className={styles.actionWrapper}>
            <button
              type="button"
              className={styles.actionItem}
              onClick={handleToggleLike}
            >
              <Icon type={isLikedByMe ? "heartFill" : "heart"} />
              <span>{post.likeCount}</span>
            </button>

            <button
              type="button"
              className={styles.actionItem}
              onClick={handleComment}
            >
              <Icon type="comment" />
              <span>{post.comments?.length || 0}</span>
            </button>
          </div>

            {isMyPost && (
              <div className={styles.moreOptionsBtnWrapper}>
                <button
                  type="button"
                  className={styles.moreOptionsBtn}
                  aria-label="More options"
                  onClick={() => setIsMenu((prev) => !prev)}
                >
                  <Icon type="pointLeader" />
                </button>
                <MoreOptionsBtn
                  menuList={menuList}
                  isMenu={isMenu}
                  setIsMenu={setIsMenu}
                />
    
              </div>
            )}


        </div>
      </div>
    </div>
  );
}
