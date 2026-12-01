import type { PostInfo } from '@/types/post';

const DRAFT_POST_STORAGE_KEY = "draftPost"

export const saveDraftPost = ( value: PostInfo[]) : void => {
  localStorage.setItem(DRAFT_POST_STORAGE_KEY,JSON.stringify(value))
}

export const getDraftPost = () : PostInfo[] | null => {
  if(typeof window === 'undefined') {
    return null
  }
  const savedPost = localStorage.getItem(DRAFT_POST_STORAGE_KEY)

  if(!savedPost) return null

  try {
    return JSON.parse(savedPost) as PostInfo[]
  } catch (error) {
    console.error("ポストデータのパースに失敗しました:", error)
    removeDraftPost()
    return null
  }
}

export const removeDraftPost = () => {
  localStorage.removeItem(DRAFT_POST_STORAGE_KEY)
}

export const fileToBase = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}