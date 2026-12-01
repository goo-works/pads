import styles from '@/components/Tag/Tag.module.css'

type TagProps = {
  name: string
}

export default function Tag( { name } : TagProps ) {
  return (
    <>
    <span className={styles.tag}>
      <span className={styles.sharp}>#</span>{name}
    </span>
    </>
  )
}