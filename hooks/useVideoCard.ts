"use client";

import { useAuth } from "@/context/AuthContext/AuthContext";
import { usePost } from "@/context/PostContext/PostContext";
import { useUser } from "@/context/UserContext/UserContext";
import { PostInfo } from "@/types/post";
import { useEffect, useState } from "react";
import { generateVideoThumbnail } from "@/utils/video";

const formatDuration = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`
};

export function useVideoCard(post: PostInfo) {
  const { toggleLikePost, deletePost, toDraftPost } = usePost();
  const { currentUser, users } = useUser();
  const { user: authUser } = useAuth();

  const [isView, setIsView] = useState(false);
  const [isMenu, setIsMenu] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoDuration, setVideoDuration] = useState("00:00");
  const [generatedThumbnail, setGeneratedThumbnail] = useState<{
    postId: string;
    url: string;
  } | null>(null);

  const activeUserId = currentUser?.userId || authUser?.userId;
  const author = users.find((u) => u.userId === post.userId);
  const authorName = author?.userName || post.postName;
  const authorAvatar = author?.avatarSrc || null;

  const thumbnailUrl = 
  post.thumbnailUrl ?? (generatedThumbnail?.postId === post.postId ? generatedThumbnail.url : null) ?? null;

  const videoUrl = post.videoUrl ?? null;
  const isLikedByMe = activeUserId ? (post.likedUsers?.includes(activeUserId) ?? false) : false;

  useEffect(() => {
    if (!post.videoUrl) return;

    let isCurrent = true;
    const videoEl = document.createElement("video");
    videoEl.src = post.videoUrl;

    videoEl.onloadedmetadata = () => {
      if (isCurrent && videoEl.duration) {
        setVideoDuration(formatDuration(videoEl.duration));
      }
    };

    if (!post.thumbnailUrl) {
      fetch(post.videoUrl)
        .then((response) => {
          if (!response.ok) {
            throw new Error(`動画データの取得に失敗しました: ${response.status}`);
          }
          return response.blob();
        })
        .then(generateVideoThumbnail)
        .then((generatedThumbnailUrl) => {
          if (isCurrent) {
            setGeneratedThumbnail({
              postId: post.postId,
              url: generatedThumbnailUrl,
            });
          }
        })
        .catch((error) => {
          console.error("保存済み動画からサムネイルを生成できませんでした:", error);
        });
    }

    return () => {
      isCurrent = false;
      videoEl.removeAttribute("src");
      videoEl.load();
    };
  }, [post.postId, post.thumbnailUrl, post.videoUrl]);

  const handleToggleLike = () => {
    if (!activeUserId) return;
    toggleLikePost(post.postId, activeUserId);
  };

  const handleDelete = () => {
    if (activeUserId === post.userId) {
      deletePost(post.userId, post.postId);
      setIsMenu(false);
    }
  }

  const handleToDraft = () => {
    if (activeUserId === post.userId) {
      toDraftPost(post.userId, post.postId);
      setIsMenu(false);
    }
  }

  const menuList = [
    { id: 1, text: "下書き", action: handleToDraft },
    { id: 2, text: "削除する", action: handleDelete },
  ];

   const isMyPost = Boolean(activeUserId && activeUserId === post.userId);

  return {
    authorName,
    authorAvatar,
    thumbnailUrl,
    videoUrl,
    videoDuration,
    isLikedByMe,
    isMyPost,
    isView,
    isMenu,
    isPlaying,
    menuList,
    setIsView,
    setIsMenu,
    setIsPlaying,
    handleToggleLike,
  };

}