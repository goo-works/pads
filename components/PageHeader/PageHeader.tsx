import type { HeaderVariant } from '@/components/PageHeader/type'
import styles from '@/components/PageHeader/PageHeader.module.css'
import { Icon } from '../Icon/Icon'

type PageHeaderProps = {
  title: string
  variant?: HeaderVariant
  handleSubmit?: () => void
}

export default function PageHeader( { title, variant, handleSubmit } : PageHeaderProps) {

const VariantContent = (variant : HeaderVariant) => {
  switch (variant) {
    case "post" :
    return (
      <button className={styles.postButton} onClick={handleSubmit}>投稿</button>
    )
    case "message" :
    return <button onClick={handleSubmit} className={styles.iconButton}>
      <Icon type="memo" />
    </button>

    default:
      return null
  }
}

  return (
      <header className={styles.header}>

        <div>
          <h1>{title}</h1>
        </div>

        {variant && (
          VariantContent(variant)
        )}

      </header>
  )
}

