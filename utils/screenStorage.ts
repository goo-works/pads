import type { NavVariant } from '@/components/BottomNav/type'
import type { Screen } from '@/context/ScreenContext/types'

const SCREEN_KEY = "screen"
const ACTIVE_NAV_KEY = "active_nav"

export const saveScreen = (value: Screen) : void => {
  localStorage.setItem(SCREEN_KEY, JSON.stringify(value))
}

export const getScreen = () : Screen | null => {
  if(typeof window === 'undefined') {
    return null
  }
  const savedScreen = localStorage.getItem(SCREEN_KEY)
  if(!savedScreen) return null

  try {
    
    return JSON.parse(savedScreen) as Screen

  } catch (error) {

    return null
  }
}

export const removeScreen = (): void => {
  localStorage.removeItem(SCREEN_KEY)
}

export const saveActiveNav = (value: NavVariant): void => {
  localStorage.setItem(ACTIVE_NAV_KEY,value)
}

export const getActiveNav = (): NavVariant | null => {
  if(typeof window === 'undefined') {
    return null
  }
  return localStorage.getItem(ACTIVE_NAV_KEY) as NavVariant | null
}

export const removeActiveNav = (): void => {
  localStorage.removeItem(ACTIVE_NAV_KEY)
}