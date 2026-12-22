"use client";

import { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_USER_CONFIG, type User } from '@/types/user';
import { onAuthStateChanged, signOut, updateProfile } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { useScreen } from '../ScreenContext/ScreenContext';

type AuthContextType = {
  user: User | null;
  isAuthenticated: boolean;
  isAuthModalOpen : boolean;
  logout: () => void;
  updateUserName: (newName: string) => Promise<void>;
  setIsAuthModalOpen : React.Dispatch<React.SetStateAction<boolean>>;
  serverError: string | null;
  setServerError: React.Dispatch<React.SetStateAction<string | null>>
}

type AuthContextProps = {
  children: React.ReactNode
}

export const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider( { children } : AuthContextProps ) {

  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const isAuthenticated = user !== null;
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [serverError, setServerError] = useState<string | null>(null);


  const { screen } = useScreen();


   useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const appUser: User = {
          ...INITIAL_USER_CONFIG,
          userId: firebaseUser.uid, 
          userName: firebaseUser.displayName || "ユーザー", 
          email: firebaseUser.email ?? "",
          avatarSrc: firebaseUser.photoURL ?? "",
        };
        setUser(appUser);
        setIsAuthModalOpen(false);
      } else {
        setUser(null);
      }
      setIsLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  }

  const updateUserName = async (newName: string) => {
    if(!auth.currentUser) {
      throw new Error("ログインしているユーザーが見つかりません")
    }
    await updateProfile(auth.currentUser, {
      displayName: newName,
    });

    setUser((prevUser) => {
      if(!prevUser) return null;
      return {
        ...prevUser,
        userName: newName,
      }
    })
  }

  return (
    <AuthContext.Provider
    value={{
      user,
      isAuthenticated,
      logout,
      updateUserName,
      isAuthModalOpen,
      setIsAuthModalOpen,
      serverError, setServerError
    }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if(!context) {
    throw new Error("useAuthを使うためにはAuthProviderで囲んでください")
  }
  return context
}