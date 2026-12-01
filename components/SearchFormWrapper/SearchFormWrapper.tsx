import styles from '@/components/SearchFormWrapper/SearchFormWrapper.module.css'

type SearchFormWrapperProps = {
  children: React.ReactNode
}

export default function SearchFormWrapper( { children } : SearchFormWrapperProps) {
  return (
    <div className={styles.searchFormWrapper}>
      {children}
    </div>
  )
}