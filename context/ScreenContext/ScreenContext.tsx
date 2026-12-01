"use client";
import { createContext, useContext, useEffect, useState } from 'react';
import { getScreen, saveScreen, getActiveNav, saveActiveNav } from '@/utils/screenStorage';
import type { Screen } from '@/context/ScreenContext/types'
import type { NavVariant } from '@/components/BottomNav/type'

type ScreenContextType = {
  screen: Screen
  setScreen: (screen: Screen) => void
  isActive: NavVariant
  setIsActive: (isActive: NavVariant) => void
}

type ScreenContextProps = {
  children: React.ReactNode
}

export const ScreenContext = createContext<ScreenContextType | null>(null)

const DEFAULT_SCREEN : Screen = 'start';
const DEFAULT_NAV : NavVariant = 'home';

export function ScreenProvider( { children } : ScreenContextProps) {

  const [screen, setScreenState] = useState<Screen>(DEFAULT_SCREEN);
  const [isActive, setIsActiveState] = useState<NavVariant>(DEFAULT_NAV);

  useEffect(() => {
    const savedScreen = getScreen();
    if (savedScreen) {
      setScreenState(savedScreen);
    }

    const savedNav = getActiveNav();
    if (savedNav) {
      setIsActiveState(savedNav);
    }
  }, []);

  const setScreen = (nextScreen: Screen) => {
    setScreenState(nextScreen)
    saveScreen(nextScreen)
  }
  
  const setIsActive = (nextNav: NavVariant) => {
    setIsActiveState(nextNav);
    saveActiveNav(nextNav)
  }

  return (
    <ScreenContext.Provider
    value={{
      screen,
      setScreen,
      isActive,
      setIsActive
    }}
    >
      {children}
    </ScreenContext.Provider>
  )
}

export function useScreen() {
  const context = useContext(ScreenContext)
  if(!context) throw new Error('useScreen は ScreenProvider の中で使ってください')
  return context;
}