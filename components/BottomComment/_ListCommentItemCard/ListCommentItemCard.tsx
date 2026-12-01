import { useUI } from '@/context/UIContext/UIContext'
import { Icon } from '@/components/Icon/Icon'
import styles from '@/components/ListItemCard/ListItemCard.module.css'
import Avatar from '@/components/Avatar/Avatar'
import Button from '@/components/Button/Button'
import type { ListItemData } from '@/components/ListItemCard/type'
import { DummyFollowingUsers } from '@/utils/dummyData/dummyData'

type ListCommentItemCardProps = {
  mode: 'message' | 'notice' | 'follow' 
  data: ListItemData
}


export default function ListCommentItemCard({ mode, data } : ListCommentItemCardProps) {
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