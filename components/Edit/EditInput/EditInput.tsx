import styles from '@/components/Edit/EditInput/EditInput.module.css'
import { motion } from 'motion/react';

type EditInputProps = {
  type: "text"
  error?: string
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, "type">

export default function EditInput( { type, error, ...props  } : EditInputProps ) {
  return (
    <div className={styles.editInputWrapper}>


      <input 
      className={styles.editInput}
      type={type}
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