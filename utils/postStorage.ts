import type { PostInfo } from '@/types/post';

const POST_STORAGE_KEY = "post"

export const savePost = ( value: PostInfo[]) : void => {
  localStorage.setItem(POST_STORAGE_KEY,JSON.stringify(value))
}

export const getPost = () : PostInfo[] | null => {
  if(typeof window === 'undefined') {
    return null
  }
  const savedPost = localStorage.getItem(POST_STORAGE_KEY)

  if(!savedPost) return null

  try {
    return JSON.parse(savedPost) as PostInfo[]
  } catch (error) {
    console.error("ポストデータのパースに失敗しました:", error)
    removePost()
    return null
  }
}

export const removePost = () => {
  localStorage.removeItem(POST_STORAGE_KEY)
}

export const fileToBase = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = (error) => reject(error)
  })
}