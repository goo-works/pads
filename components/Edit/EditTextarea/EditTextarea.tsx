import styles from '@/components/Edit/EditTextarea/EditTextarea.module.css'
import { motion } from 'motion/react';

type EditTextareaProps = {
  error?: string
} & Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "error">

export default function EditTextarea( { error, ...props  } : EditTextareaProps ) {
  return (
    <div className={styles.editTextareaWrapper}>

      <textarea 
      className={styles.editTextarea}
      {...props}
      />

      {error && (
        <motion.p
        className={styles.errorMessage}
        initial={{ opacity: 0, y: -5}}
        animate={{ opacity: 1, y: 0}}
        >
          {error}
        </motion.p>
      )}

    </div>
  )
}