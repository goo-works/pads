import styles from '@/components/UserItem/UserItem.module.css'
import { useUI } from '@/context/UIContext/UIContext'
import { Icon } from '@/components/Icon/Icon'
import FollowButton from '../FollowButton/FollowButton'

const NoticeArray = [
  {
    id: 1,
    userAvatar: "/assets/4.png",
    userName: "kenta_gg",
    text: "このクリップめっちゃ良かったです！",
    createdAt: Date.now(),
    unread: 3,
    read: false,
    variant: "heart"
  },
  {
    id: 2,
    userAvatar: "/assets/4.png",
    userName: "kenta_gg",
    text: "このクリップめっちゃ良かったです！",
    createdAt: Date.now(),
    unread: 3,
    read: false,
    variant: "comment"
  },
  {
    id: 3,
    userAvatar: "/assets/4.png",
    userName: "kenta_gg",
    text: "このクリップめっちゃ良かったです！",
    createdAt: Date.now(),
    unread: 3,
    read: false,
    variant: "user"
  },
  {
    id: 4,
    userAvatar: "/assets/4.png",
    userName: "kenta_gg",
    text: "このクリップめっちゃ良かったです！",
    createdAt: Date.now(),
    unread: 3,
    read: false,
    variant: "info"
  },

] as const

export default function UserItem() {

  const { formatRelativeTime } = useUI()


  return (

    <div className={styles.noticeList}>

      {NoticeArray.map((notice) => (

        <div 
        key={notice.id}
        className={styles.noticeItem} 
        >
          <div className={styles.noticeItemWrap}>

            <div className={styles.avatarWrap}>
              <div className={styles.avatar}>
                <img src={notice.userAvatar} alt="" />
              </div>
            </div>

            <div className={styles.noticeItemText}>
              <div className={styles.left}>
                <span className={styles.userName}>{notice.userName}</span>
                <p className={styles.text}>{notice.text}</p>
              </div>

              <FollowButton />

            </div>

          </div>

        </div>

      ))}

    </div>

  )
}