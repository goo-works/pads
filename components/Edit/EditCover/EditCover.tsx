import styles from '@/components/Edit/EditCover/EditCover.module.css'

type EditCoverProps = {
  coverSrc: string | null
  action: (e: React.ChangeEvent<HTMLInputElement>) => void
}

export default function EditCover( { coverSrc, action } : EditCoverProps) {
  return (
      <div className={styles.cover}>
    {coverSrc && (
      <img src={coverSrc} alt="カバー" />
    )}

    <label className={styles.coverEditTrigger}>
      <span className={styles.coverText}>
        カバーを変更 <br/>
        推奨サイズ 380 × 120
      </span>
      <input
        type="file"
        name="cover" 
        accept="image/*"
        onChange={action}
        className={styles.coverEditInput}
      />
    </label>
  </div>
  )
}