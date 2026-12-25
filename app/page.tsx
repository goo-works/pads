"use client";
import { useState, useEffect } from 'react';
import Front from '@/screens/Front/Front';
import { useScreen } from '@/context/ScreenContext/ScreenContext';
import Home from '@/screens/Home/Home';
import Post from '@/screens/Post/Post';
import Message from '@/screens/Message/Message';
import Notice from '@/screens/Notice/Notice';
import User from '@/screens/User/User';
import Search from '@/screens/Search/Search';
import { removePost } from '@/utils/postStorage';
import { removeUser } from '@/utils/authStorage';
import Signup from '@/screens/Signup/Signup';
import Login from '@/screens/Login/Login';
import { removeActiveNav, removeScreen } from '@/utils/screenStorage';
import EditUser from '@/screens/EditUser/EditUser';
import CreateMessage from '@/screens/CreateMessage/CreateMessage';
import { useAuth } from '@/context/AuthContext/AuthContext';
import EmailSignup from '@/screens/EmailSignup/EmailSignup';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';

export default function App() {
  const { screen, setScreen } = useScreen();
  const { logout } = useAuth();
  
  const [isMounted, setIsMounted] = useState(false);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const reset = () => {
    removePost();
    removeUser();
    removeScreen();  
    removeActiveNav();
    logout();
    location.reload(); 
  };

  if (!isMounted) {
    return null; 
  }

  return (
    <div className='container'>
      {process.env.NODE_ENV === "development" && (
        <>  
        <button onClick={reset} style={{ position: "fixed", top: 0, left: 0, zIndex: 9999 }}>リセット</button>
        <button onClick={() => setScreen("home")} style={{ position: "fixed", top: 40, left: 0, zIndex: 9999 }}>ホームへ</button>
        </>
      )}

      {isBooting && (
        <LoadingScreen
          label="LOADING ASSETS..."
          duration={1400}
          onComplete={() => setIsBooting(false)}
        />
      )}

        {screen === "start" && <Front />}
        {screen === "select" && <Signup />}
        {screen === "emailSignup" && <EmailSignup />}
        {screen === "login" && <Login />}
        {screen === "home" && <Home />}
        {screen === "post" && <Post />}
        {screen === "message" && <Message />}
        {screen === "notice" && <Notice />}
        {screen === "editUser" && <EditUser />}
        {screen === "user" && <User />}
        {screen === "search" && <Search />}
        {screen === "createMessage" && <CreateMessage />}

    </div>
  );
}
