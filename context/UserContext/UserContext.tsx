"use client";
import { useEffect, useState } from 'react';
import { createContext, useContext } from 'react';
import type { User } from '@/types/user';
import { getUser, saveUser } from '@/utils/authStorage';
import { useAuth } from '@/context/AuthContext/AuthContext';

type UserContextType = {
  users: User[]
  currentId: string | null
  setCurrentId: (id: string) => void
  registerNewUser: (newUser: User) => void
  updateUserInfo: (userId: string, updateInfo: Partial<User>) => Promise<void>
  toggleFollowUser: (targetUserId: string, currentUserId: string) => Promise<void>
}
 
type UserContextProps = {
  children: React.ReactNode
}

export const UserContext = createContext<UserContextType | null>(null)

export function UserProvider( { children } :  UserContextProps) {

  const { user: authUser } = useAuth();
  const [users, setUsers] = useState<User[]>(() => {
    const saved = getUser();
    return Array.isArray(saved) ? saved : [];
  })
  const [currentId, setCurrentIdState] = useState<string | null>(null);

  useEffect(() => {
    if(authUser) {
      setCurrentIdState(authUser.userId);
      setUsers((prev) => {
        const exists = prev.some((u) => u.userId === authUser.userId);
        if(exists) return prev;

        const updated = [...prev, authUser];
        saveUser(updated);
        return updated;
      });
    } else {
      setCurrentIdState(null);
    }

  },[authUser])
 
  const registerNewUser = (newUser: User) => {
    setUsers((prev) => {
      const updated = [...prev, newUser]
      saveUser(updated)
      return updated
    });
  }

  const updateUserInfo = async (userId: string, updatedUsers: Partial<User>) => {
    setUsers((prev) => {
      const updated = prev.map((user) => user.userId === userId ? {...user, ...updatedUsers} : user)
      saveUser(updated)
      return updated
    })
  }

  const toggleFollowUser = async (targetUserId: string, currentUserId: string) => {
    if(!targetUserId || !currentUserId) return
    setUsers((prev) => {
      const updated = prev.map((user) => {
        if(user.userId === currentUserId) {
          const isFollowing = user.following.includes(targetUserId)
          return {
            ...user,
            following: isFollowing ? user.following.filter((id) => id !== targetUserId)  : [...user.following, targetUserId]
          }
        }
        return user
      })
      saveUser(updated)
      return updated
    })
  }


  return (

    <UserContext.Provider
    value={{
      users,
      currentId,
      setCurrentId: setCurrentIdState,
      registerNewUser,
      updateUserInfo,
      toggleFollowUser
    }}
    >
      {children}
    </UserContext.Provider>

  )
}

export function useUser() {
  const context = useContext(UserContext)
  if(!context) {
    throw new Error("useUserを使うためには、UserProviderを囲んでください")
  }

  const currentUser = context.users.find((u) => u.userId === context.currentId) || null;
  
  return {
    ...context,
    currentUser
  }
}