import styles from '@/components/MoreOptionsBtn/MoreOptionsBtn.module.css'

type MoreOptionsBtnWrapperProps = {
  children: React.ReactNode
}

export default function MoreOptionsBtnWrapper( { children } : MoreOptionsBtnWrapperProps ) {
  return (
    <div className={styles.moreOptionsBtnWrapper}>
      {children}
    </div>
  )
}