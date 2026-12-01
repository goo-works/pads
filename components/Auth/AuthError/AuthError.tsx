import styles from '@/components/Auth/AuthError/AuthError.module.css'

type AuthErrorProps = {
  message: string
}

function AuthError({ message } : AuthErrorProps) {

  if(!message) return null

  return (
    <div className={styles.absoluteBanner}>
      {message}
    </div>
  )
}

export default AuthError;