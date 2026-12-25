import type { PostInfo } from '@/types/post';

const DRAFT_POST_STORAGE_KEY = "draftPost";

export const saveDraftPost = (value: PostInfo[]): void => {
  if (typeof window === "undefined") return;

  try {
    const serializablePosts = value.map((post) => ({
      ...post,
      videoUrl: post.videoUrl?.startsWith("blob:") ? null : post.videoUrl,
    }));

    localStorage.setItem(DRAFT_POST_STORAGE_KEY, JSON.stringify(serializablePosts));
  } catch (error) {
    console.warn("下書きデータの保存に失敗しました（容量上限など）:", error);
  }
};

export const getDraftPost = (): PostInfo[] | null => {
  if (typeof window === 'undefined') {
    return null;
  }
  const savedPost = localStorage.getItem(DRAFT_POST_STORAGE_KEY);

  if (!savedPost) return null;

  try {
    return JSON.parse(savedPost) as PostInfo[];
  } catch (error) {
    console.error("下書きデータのパースに失敗しました:", error);
    removeDraftPost();
    return null;
  }
};

export const removeDraftPost = () => {
  localStorage.removeItem(DRAFT_POST_STORAGE_KEY);
};

export const fileToBase = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};
