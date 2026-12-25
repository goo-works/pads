"use client";

import { useEffect, useState, useRef } from "react";
import { usePost } from "@/context/PostContext/PostContext";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { useAuth } from "@/context/AuthContext/AuthContext";
import { generateVideoThumbnail } from "@/utils/video";

export const MAX_DESC_LENGTH = 150;
export const MAX_TAGS_LENGTH = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function usePostForm() {

  const { setScreen, setIsActive } = useScreen();
  const { serverError, setServerError } = useAuth();
  const { addPost } = usePost();
  const { user } = useAuth();
  
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [customThumbnail, setCustomThumbnail] = useState<File | null>(null);
  const [previewThumbnailUrl, setPreviewThumbnailUrl] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [loading, setLoading] = useState(false);
  const thumbnailRequestId = useRef(0);

  useEffect(() => {
    return () => {
      if(previewThumbnailUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(previewThumbnailUrl);
      }
    }
  },[previewThumbnailUrl]);

  const tagArray = tags.split(/\s+/).filter(Boolean);

  const handleVideoSelect = async (file: File) => {
    setServerError(null);

    const requestId = ++thumbnailRequestId.current

    if(file.size > MAX_FILE_SIZE) {
      setServerError('動画サイズが大きすぎます。5MB以下のクリップを選択してください。')
      setVideoFile(null);

      if(!customThumbnail) {
        setPreviewThumbnailUrl(null);
      }
      return
    }

    setVideoFile(file);
    if(!customThumbnail) setPreviewThumbnailUrl(null);

    try {
      const autoGenerateUrl = await generateVideoThumbnail(file);
      if(requestId === thumbnailRequestId.current && !customThumbnail) {
        setPreviewThumbnailUrl(autoGenerateUrl)
      }
    } catch (error: any) {
      console.error('サムネイルの自動生成に失敗しました:', error);
      if(requestId === thumbnailRequestId.current && !customThumbnail) {
        setPreviewThumbnailUrl(null);
        setServerError('サムネイルを自動で作成できませんでした。画像を選択してください');
      }
    }
  }

  const handleThumbnailSelect = (imageFile: File) => {
    setServerError(null);
    thumbnailRequestId.current += 1;
    setCustomThumbnail(imageFile);

    const previewUrl = URL.createObjectURL(imageFile);
    setPreviewThumbnailUrl(previewUrl);
  }

  const handleSubmit = async () => {
    setServerError(null);
    if (!user || loading) return

    if (!videoFile) {
      setServerError('動画を選択してください');
      return
    }

    if(!description.trim()) {
      setServerError('クリップについて入力してください');
      return
    }

    try {
      setLoading(true);

      await addPost(
        user.userId,
        user.userName,
        description,
        tagArray,
        videoFile,
        customThumbnail
      )

      await new Promise((resolve) => setTimeout(resolve, 1400));
      setTags('');
      setVideoFile(null);
      setDescription('');
      setCustomThumbnail(null);
      setPreviewThumbnailUrl(null);

      setScreen('home');
      setIsActive('home');
    } catch {
      setServerError("動画の投稿に失敗しました。もう一度試してください。")
    } finally {
      setLoading(false)
    }

  }

  const handleTagsChange = (value: string) => {
  const nextTags = value.split(/\s+/).filter(Boolean);
  if (nextTags.length <= MAX_TAGS_LENGTH) {
    setTags(value);
  }
};
  
  return {
    previewThumbnailUrl,
    description,
    tags,
    tagCount: tagArray.length,
    loading,
    serverError,
    setDescription,
    handleThumbnailSelect,
    handleVideoSelect,
    handleTagsChange,
    handleSubmit,
  }

}