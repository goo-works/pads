export default function ListCommentItemCard() {
  return (
    <div key={comment.id} className={styles.item}>
      <Avatar sizeVariant="small" />

      <div>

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
          <span>返信</span>
          <span onClick={() => deleteComment(comment.id)}>削除</span>
        </div>

      </div>

    </div>
  )
}