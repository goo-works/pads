import styles from '@/components/CardFlexWrapper/CardFlexWrapper.module.css'
import BottomComment from '@/components/BottomComment/BottomComment'

type CardFlexWrapperProps = {
  children: React.ReactNode,
  isOpenComment: boolean,
  setIsOpenComment: React.Dispatch<React.SetStateAction<boolean>>
  activePostId: string | null
}

export default function CardFlexWrapper({ children, isOpenComment, setIsOpenComment, activePostId } : CardFlexWrapperProps) {
  return (
    <>
      <div className={styles.cardWrapper}>
        {children}
      </div>
      <BottomComment 
      isOpen={isOpenComment} 
      onClose={() => setIsOpenComment(false)} 
      postId={activePostId ?? undefined}
      />
    </>
  )
}