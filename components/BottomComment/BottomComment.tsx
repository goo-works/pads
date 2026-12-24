"use client";
import { useEffect, useState, useRef } from 'react'
import styles from '@/components/BottomComment/BottomComment.module.css'
import Avatar from '@/components/Avatar/Avatar'
import { usePost } from '@/context/PostContext/PostContext';
import { useUser } from '@/context/UserContext/UserContext';
import type { Comment } from '@/types/post';
import { useUI } from '@/context/UIContext/UIContext';

type BottomCommentProps = {
  isOpen: boolean;
  onClose: () => void;
  postId?: string;
}

export default function BottomComment({ isOpen, onClose, postId }: BottomCommentProps) {
  const { currentUser, users } = useUser();
  const { formatRelativeTime } = useUI();
  const [commentText, setCommentText] = useState("");
  const { posts, addComment, deleteComment } = usePost();
  const [loading, setLoading] = useState<boolean>(false);
  
  const inputRef = useRef<HTMLInputElement>(null)

  const targetPostId = postId || posts[0]?.postId;
  const currentPost = posts.find(p => p.postId === targetPostId);
  const comments = currentPost?.comments || [];

  const sortedComments = (() => {
    const baseComments = [...comments].sort(
      (a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt)
    );

    const result: Comment[] = [];
    const processedIds = new Set<string>();

    baseComments.forEach((comment) => {
      const isReply = comment.content.trim().startsWith('@');
      if (!isReply && !processedIds.has(comment.id)) {
        result.push(comment);
        processedIds.add(comment.id);

        const repliesForThis = baseComments
          .filter((c) => c.content.trim().startsWith(`@${comment.userName}`))
          .reverse(); 

        repliesForThis.forEach((reply) => {
          if (!processedIds.has(reply.id)) {
            result.push(reply);
            processedIds.add(reply.id);
          }
        });
      }
    });

    baseComments.forEach((comment) => {
      if (!processedIds.has(comment.id)) {
        result.push(comment);
      }
    });

    return result;
  })();

  const handleSubmit = async () => {
      if (!commentText.trim() || !targetPostId || !currentUser || loading) return;

      try {
        setLoading(true);

        await addComment(
          targetPostId,
          commentText.trim(),
          currentUser.userId,
          currentUser.userName
        );
        
        setCommentText(""); 
      } catch (error) {
        console.error("コメントの投稿に失敗しました:", error);
      } finally {
        setLoading(false);
      }
  }

  const handleReplyClick = (userName: string) => {
    setCommentText(`@${userName} `)
    setTimeout(() => {
      inputRef.current?.focus()
    }, 50)
  }

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  if (!isOpen) return null;

  return (
    <div className={styles.root}>
      <div className={styles.overlay} onClick={onClose} />

      <div className={styles.sheet}>
        <div className={styles.dragHandle} onClick={onClose} />
        
        <div className={styles.header}>
          <h3>コメント ({comments.length})</h3>
        </div>

        <div className={styles.commentList}>
          {comments.length === 0 ? (
            <div className={styles.emptyText}>コメントはまだありません</div>
          ) : (
            sortedComments.map((comment: Comment) => {
              const isReply = comment.content.trim().startsWith('@');

              const commentAuthor = users.find((u) => u.userId === comment.userId);
              return (
                <div 
                  key={comment.id} 
                  className={`${styles.item} ${isReply ? styles.replyItem : ''}`}
                >
                  
                  <Avatar src={commentAuthor?.avatarSrc} sizeVariant="small" />

                  <div className={styles.commentBody}>
                    <div className={styles.userInfoTop}>
                      <div className={styles.userName}>
                        {comment.userName}
                      </div>
                      <div className={styles.createdAt}>
                        {formatRelativeTime(Date.parse(comment.createdAt))}
                      </div>
                    </div>

                    <div className={styles.content}>
                      {comment.content}
                    </div>

                    <div className={styles.userInfoBottom}>
                      <span onClick={() => handleReplyClick(comment.userName)}>返信</span>
                      <span onClick={() => deleteComment(comment.id)}>削除</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div> 

        <div className={styles.inputWrapper}>
          <Avatar src={currentUser?.avatarSrc} sizeVariant="small" /> 
          
          <div className={styles.inputContainer}>
            <input 
              ref={inputRef} 
              type="text" 
              placeholder="コメントを追加..." 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              className={styles.input}
              onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            />
            {commentText.trim() && (
              <button 
                className={styles.postButton} 
                type="button" 
                onClick={handleSubmit}
                disabled={loading || !commentText.trim()} 
              >
              {loading ? "投稿中..." : "投稿する"}
              </button>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}
