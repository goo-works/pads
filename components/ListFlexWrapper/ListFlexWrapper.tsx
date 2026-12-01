import styles from '@/components/ListFlexWrapper/ListFlexWrapper.module.css'

type ListFlexWrapper = {
  children: React.ReactNode
}

export default function ListFlexWrapper( { children } : ListFlexWrapper ) {
  return (
    <div className={styles.listContainer}>
      {children}
    </div>
  )
}