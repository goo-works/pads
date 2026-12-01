"use client";

import { createContext, useContext } from 'react';

type UIContextProps = {
  formatRelativeTime: (dateString: number) => string
}

type UIProviderProps = {
  children: React.ReactNode
}

const UIcontext = createContext<UIContextProps | null>(null)

export function UIProvider( { children } : UIProviderProps ) {


  function formatRelativeTime(dateString: number) {
    
    const now = new Date()
    const past = new Date(dateString)
    
    const diffMs = now.getTime() - past.getTime()
    const diffSec = Math.floor(diffMs / 1000)
    const diffMin = Math.floor(diffSec / 60)
    const diffHour = Math.floor(diffMin / 60)
    const diffDay = Math.floor(diffHour / 24)
    
    if(diffSec < 60) return "今"
    if(diffMin < 60) return `${diffMin}分前`
    if(diffHour < 24) return `${diffHour}時間前`
    if(diffDay < 7) return `${diffDay}日前`
    
    const d = past
    const yyyy = d.getFullYear()
    const mm = String(d.getMonth() + 1).padStart(2, "0")
    const dd = String(d.getDate()).padStart(2, "0")
    const hh = String(d.getHours()).padStart(2, "0")
    const min = String(d.getMinutes()).padStart(2, "0")
    
    return `${yyyy}-${mm}-${dd} ${hh}:${min}`
  }

  return (
    <UIcontext.Provider
    value={{
      formatRelativeTime
    }}
    >
      {children}
    </UIcontext.Provider>
  )
}

export function useUI() {
  const context = useContext(UIcontext)
  if(!context) throw new Error('useUIはUiProviderの中で使ってください')
  return context;
}