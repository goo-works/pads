"use client";
import { useState } from 'react'
import HeaderBg from '@/components/HeaderBg/HeaderBg'
import PageHeader from '@/components/PageHeader/PageHeader'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import BackButton from '@/components/BackButton/BackButton'
import Button from '@/components/Button/Button'
import styles from '@/screens/Signup/Signup.module.css'
import Privacy from '@/screens/Privacy/Privacy'
import EmailSignForm from '@/components/Auth/EmailSignupForm/EmailSignupForm'
import { auth, googleProvider } from '@/lib/firebase';
import { signInWithPopup } from 'firebase/auth';

type SignupStep =   
  | "select"
  | "googleSignup"
  | "emailSignup"

export default function Signup() {

  const { setScreen } = useScreen()
  const [step, setStep] = useState<SignupStep>("select")

  const [loading, setLoading] = useState<boolean>(false)
  const [serverError, setServerError] = useState<string | null>(null); 

  const handleBack = () => {
    if(step !== "select") {
      setStep("select")
    } else {
      setScreen("start")
    }
  }

  const handleGoogleSignup = async () => {
    setServerError(null);
    try {
      setLoading(true)
      await signInWithPopup(auth, googleProvider);
    } catch (error: any) {
      setServerError("Googleログイン中にエラーが発生しました。");
    } finally {
      setLoading(false)
      handleBack()
    }
  };


  return (


      <div className='wrapper'>
            
        <HeaderBg />

        <div className="inner">

            <BackButton onBack={handleBack} />

            {step === "select" && (

              <>
                <PageHeader title="以下から、新規登録" />

                <div className={styles.flex}>
                  <Button variant='googleSignup' size='large' onClick={() => handleGoogleSignup()}>Googleで新規登録</Button>
                  <Button variant='emailSignup' size='large' onClick={() => setStep("emailSignup")}>メールアドレスで新規登録</Button>
                </div>

                <div className={styles.alreadyMember}>すでにメンバーですか？<button onClick={() => setScreen("login")}>ログイン</button></div>
              
              </>
            )}


            {step === "emailSignup" && (
              <>
                <PageHeader title="メールアドレスでアカウントを作成する" />
      
                <p className='normalText'>アカウントを作成するには、有効なメールアドレス及び、8桁以上のパスワードを入力してください。</p>
            
            
                <EmailSignForm onClose={handleBack} />
              </>
            )}

            <Privacy />

        </div>



      </div>

  )
}