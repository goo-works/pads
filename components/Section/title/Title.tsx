import styles from '@/components/Section/title/Title.module.css'

type TitleProps = {
  title: string
  subText?: string
}

export default function Title( { title, subText } : TitleProps ) {
  return (
    <h2 className={styles.title}>
      {title}
      {subText && (
        subText
      )}
    </h2>
  )
}