import HeaderBg from '@/components/HeaderBg/HeaderBg'
import PageHeader from '@/components/PageHeader/PageHeader'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import EmailLoginForm from '@/components/Auth/EmailLoginForm/EmailLoginForm'
import BackButton from '@/components/BackButton/BackButton'

export default function Login() {

  const { setScreen } = useScreen()
  
  const handleBack = () => {
    setScreen("start")
  }

  return (


      <div className='wrapper'>
            


        <HeaderBg />

        <div className="inner">
          <BackButton onBack={handleBack} />
          <PageHeader title="メールアドレスでログインする"  />

          <p className='normalText'>ログインするには、有効なメールアドレス及び、8桁以上のパスワードを入力してください。</p>
      
       
          <EmailLoginForm />
        </div>

      </div>

  )
}