import type { ButtonVariant } from '@/components/Button/types'
import styles from '@/components/Button/Button.module.css'
import type { Screen } from '@/context/ScreenContext/types'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import type { ComponentPropsWithoutRef } from 'react'

type ButtonProps = ComponentPropsWithoutRef<'button'> & {
  variant: ButtonVariant
  size?: 'large'
  screen?: Screen,
  children: React.ReactNode
}

export default function Button( { 
  variant, 
  size, 
  screen, 
  children, 
  onClick, 
  disabled,
  type = "button",
  ...props } : ButtonProps ) {

  const { setScreen } = useScreen()

  const classContent = () => {

    const s = styles
    switch (variant) {
      case 'login':
        return s.login
      case 'guest':
        return s.guest
      case 'googleSignup':
        return s.googleSignup
      case 'emailSignup':
        return s.emailSignup
      case 'cancel':
        return s.cancel
      case 'default':
        return ""
      default: 
      return ""
    }

  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (screen) {
      setScreen(screen);
    }
    if (onClick) {
      onClick(e);
    }
  };


  return (
    <button 
    type={type}
    style={{ width: size === 'large' ? '100%' : '' }}
    className={`${classContent()} ${styles.button}`} 
    onClick={handleClick}
    disabled={disabled}
    {...props}
    >{children}</button>
  )

}