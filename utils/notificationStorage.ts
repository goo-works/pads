import type { Notification } from '@/types/notification';

const NOTIFY_STORAGE_KEY = "notifications"

export const saveNotifications = (value: Notification[]): void => {
  localStorage.setItem(NOTIFY_STORAGE_KEY, JSON.stringify(value))
}

export const getNotifications = (): Notification[] | null => {
  if(typeof window === 'undefined') {
    return null
  }
  const savedNotify = localStorage.getItem(NOTIFY_STORAGE_KEY)

  if(!savedNotify) return null

  try {
    return JSON.parse(savedNotify) as Notification[]
  } catch (error) {
    console.error("通知データのパースに失敗しました:", error)
    return null
  }
}

export const removeNotifications = () : void => {
  localStorage.removeItem(NOTIFY_STORAGE_KEY)
}