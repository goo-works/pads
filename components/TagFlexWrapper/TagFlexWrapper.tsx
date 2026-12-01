import styles from '@/components/TagFlexWrapper/TagFlexWrapper.module.css'

type TagFlexWrapper = {
  plus?: boolean
  children: React.ReactNode
}

export default function TagFlexWrapper( { plus, children } : TagFlexWrapper) {
  return (
    <div className={styles.tagsContainer}>
      <>
      {plus && (
        <button className={styles.addTag} type="button">+</button>
      )}
      
      {children}
      </>
    </div>
  )
}