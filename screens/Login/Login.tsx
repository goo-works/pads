import HeaderBg from '@/components/HeaderBg/HeaderBg'
import PageHeader from '@/components/PageHeader/PageHeader'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import EmailLoginForm from '@/components/Auth/EmailLoginForm/EmailLoginForm'
import BackButton from '@/components/BackButton/BackButton'
import { useAuth } from '@/context/AuthContext/AuthContext'
import AuthError from '@/components/Auth/AuthError/AuthError'
import { useEffect } from 'react'

export default function Login() {

  const { setScreen } = useScreen();
  const { serverError, setServerError } = useAuth();

  useEffect(() => {
    return () => setServerError(null);
  }, [setServerError]);

  const handleBack = () => {
    setScreen("select")
  }

  return (


      <div className='wrapper'>

        <HeaderBg />


        {serverError && (
          <AuthError message={serverError} />
        )}


        <div className="inner">
          <BackButton onBack={handleBack} />
          <PageHeader title="メールアドレスでログインする"  />

          <p className='normalText'>ログインするには、有効なメールアドレス及び、8桁以上のパスワードを入力してください。</p>
      
          <EmailLoginForm />
        </div>

      </div>

  )
}