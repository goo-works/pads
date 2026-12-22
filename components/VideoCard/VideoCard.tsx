"use client";
import { usePost } from '@/context/PostContext/PostContext';
import { Icon } from '@/components/Icon/Icon';
import { useEffect, useState } from 'react';
import styles from '@/components/VideoCard/VideoCard.module.css';
import type { PostInfo } from '@/types/post';
import { useUser } from '@/context/UserContext/UserContext';
import MoreOptionsBtn from '@/components/MoreOptionsBtn/MoreOptionsBtn';
import Avatar from '@/components/Avatar/Avatar';
import { generateVideoThumbnail } from '@/utils/video';
import Tag from '@/components/Tag/Tag';
import TagFlexWrapper from '@/components/TagFlexWrapper/TagFlexWrapper';

type VideoCardProps = {
  post: PostInfo
  onOpenComment: () => void
}

const MaxMoreText = 20

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export default function VideoCard( { post, onOpenComment } : VideoCardProps ) {

  const { toggleLikePost, deletePost, toDraftPost } = usePost()
  const { currentUser } = useUser()
  const [isView, setIsView] = useState<boolean>(false)
  const [isMenu, setIsMenu] = useState<boolean>(false)
  const [generatedThumbnail, setGeneratedThumbnail] = useState<{ postId: string; url: string } | null>(null)
  
  const thumbnailUrl = post.thumbnailUrl ?? (generatedThumbnail?.postId === post.postId ? generatedThumbnail.url : undefined) ?? undefined;
  const videoUrl = post.videoUrl ?? undefined;
  const [videoDuration, setVideoDuration] = useState<string>("00:00");

  const isLikedByMe = currentUser?.userId
    ? (post.likedUsers?.includes(currentUser.userId) ?? false)
    : false;
  const [isPlaying, setIsPlaying] = useState(false);

  // 重複していたuseEffectを1つに統合し、役割を整理
  useEffect(() => {
    if (!post.videoUrl) return;

    let isCurrent = true;

    const videoEl = document.createElement('video');
    videoEl.src = post.videoUrl;
    videoEl.onloadedmetadata = () => {
      if (isCurrent && videoEl.duration) {
        setVideoDuration(formatDuration(videoEl.duration));
      }
    };

    if (!post.thumbnailUrl) {
      console.log('Generating thumbnail for video:', post.videoUrl);
      
      fetch(post.videoUrl)
        .then((response) => {
          if (!response.ok) throw new Error(`動画データの取得に失敗しました: ${response.status}`);
          return response.blob();
        })
        .then(generateVideoThumbnail)
        .then((generatedThumbnailUrl) => {
          if (isCurrent) {
            setGeneratedThumbnail({ postId: post.postId, url: generatedThumbnailUrl });
          }
        })
        .catch((error) => {
          console.error('保存済み動画からサムネイルを生成できませんでした:', error);
        });
    }

    return () => {
      isCurrent = false;
    };
  }, [post.postId, post.thumbnailUrl, post.videoUrl]);

  const MenuArray = [
    {
      id: 1,
      text: "下書き",
      action: () =>  handleToDraft(post.userId, post.postId)
    },
    {
      id: 2,
      text: "削除する",
      action: () => handleDelete(post.userId, post.postId) 
    }
  ]

  const handleDelete = (userId: string, postId: string) => {
    if (currentUser?.userId === userId) {
      deletePost(userId, postId)
      setIsMenu(false) 
    }
  }

  const handleToDraft = (userId: string, postId: string) => {
    if (currentUser?.userId === userId) {
      toDraftPost(userId, postId)
      setIsMenu(false)
    }
  }

  console.log({
  isLikedByMe,
  myId: currentUser?.userId,
  likedUsers: post.likedUsers,
});

  return (
    <div className={styles.videoCardContainer}>

      <div className={styles.thumbnailBox} onClick={() => videoUrl && setIsPlaying(true)}>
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
              src={thumbnailUrl} 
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
            <Avatar src={currentUser?.avatarSrc || undefined} sizeVariant="medium" />
            <div className={styles.textGroup}>
              <span className={styles.userName}>{post.postName}</span>
              <p className={`${styles.postText} ${isView === true ? styles.isView : ""}`}>{post.postDescription}</p>

              {!isView && post.postDescription.length >= MaxMoreText  && (
                <span className={styles.more} onClick={() => setIsView(true)}>もっとみる</span>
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
            onClick={() => {
              if (!currentUser?.userId) return;
              toggleLikePost(post.postId, currentUser.userId);
            }}
            >
              <Icon type={isLikedByMe ? "heartFill" : "heart"} />

              
            
              <span>{post.likeCount}</span>
            </button>

            <button className={styles.actionItem} onClick={onOpenComment}>
              <Icon type="comment" />
              <span>{post.comments?.length || 0}</span>
            </button>
          </div>

          <div className={styles.moreOptionsBtnWrapper}>
            <button className={styles.moreOptionsBtn} aria-label="More options" onClick={() => setIsMenu((prev) => !prev)}>
              <Icon type="pointLeader" />
            </button>
            <MoreOptionsBtn menuList={MenuArray} isMenu={isMenu} setIsMenu={setIsMenu} />
          </div>
        </div>
      </div>
    </div>
  );
}
