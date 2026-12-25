"use client";

import { createContext, useContext, useState } from 'react';
import type { Comment, PostInfo } from '@/types/post';
import { fileToBase, getPost, savePost } from '@/utils/postStorage';
import { getDraftPost, saveDraftPost } from '@/utils/draftPostStorage';
import { generateVideoThumbnail } from '@/utils/video';

type PostContextType = {
  posts: PostInfo[]
  draftPosts: PostInfo[]
  addPost: (userId: string, postName: string, postDescription: string, postTags: string[], videoFile: File | null, thumbnailFile: File | null) => Promise<void>
  toggleLikePost: (postId: string, currentUserId: string) => Promise<void>
  addComment: (postId: string, content: string, userId: string, userName: string) => Promise<void>
  deleteComment: (commentId: string) => void
  deletePost: (userId: string, postId: string) => void
  toDraftPost: (userId: string, postId: string) => void
  toPublishPost: (userId: string, postId: string) => void
}

export const PostContext = createContext<PostContextType | null>(null)

type PostContextProps = {
  children: React.ReactNode
}

export function PostProvider( { children } : PostContextProps ) {


  const [posts, setPosts] = useState<PostInfo[]>(() => {
    return getPost() || []
  })

  const [draftPosts, setDraftPosts] = useState<PostInfo[]>(() => {
    return getDraftPost() || []
  })

  const addPost = async (userId: string, postName: string, postDescription: string, postTags: string[], videoFile: File | null, thumbnailFile: File | null) => {

    await new Promise((resolve) => setTimeout(resolve, 1000))

    let videoDataUrl : string | null = null
    let finalThumbnailUrl : string | null = null

    if(videoFile) {
       videoDataUrl = URL.createObjectURL(videoFile);

      if(thumbnailFile) {
        finalThumbnailUrl = await fileToBase(thumbnailFile)
      } else {
        finalThumbnailUrl = await generateVideoThumbnail(videoFile)
      }
    }

    const newPost : PostInfo = {
      comments: [],
      postId: `post-${crypto.randomUUID()}`,
      postDescription: postDescription,
      postTags: postTags,
      userId: userId,
      postName: postName,
      likeCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      selectedFile: null,
      videoUrl: videoDataUrl,
      thumbnailUrl: finalThumbnailUrl,
      likedUsers: [],
    }

    setPosts((prev) => {
      const update = [newPost, ...prev]
      savePost(update)
      return update
    })
  }

  const deletePost = (userId: string, postId: string) => {
    if (!userId || !postId) return;

    setPosts((prev) => {
      const update = prev.filter((post) => !(post.postId === postId && post.userId === userId));
      savePost(update);
      return update;
    });

    setDraftPosts((prev) => {
      const update = prev.filter((post) => !(post.postId === postId && post.userId === userId));
      saveDraftPost(update); 
      return update;
    });
  };


  const toDraftPost = (userId: string, postId: string) => {
    if(!userId || !postId) return

    const targetPost = posts.find((post) => post.postId === postId)

    if (!targetPost || targetPost.userId !== userId) return;

    setPosts((prev) => {
      const update = prev.filter((post) => post.postId !== postId)
      savePost(update)
      return update
    });

    setDraftPosts((prev) => {
      const  update = [...prev, targetPost]
      saveDraftPost(update)
      return update
    });


  }

  const toPublishPost = (userId: string, postId: string) => {
    if (!userId || !postId) return;

    const targetPost = draftPosts.find((post) => post.postId === postId);

    if (!targetPost || targetPost.userId !== userId) return;

    setDraftPosts((prev) => {
      const update = prev.filter((post) => post.postId !== postId);
      saveDraftPost(update);
      return update;
    });

    setPosts((prev) => {
      const update = [targetPost, ...prev];
      savePost(update);
      return update;
    });
  };




  const addComment = async (postId: string, content: string, userId: string, userName: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const newComment : Comment = {
      id: `comment-${crypto.randomUUID()}`,
      postId: postId,
      content: content,
      userId: userId,
      userName: userName,
      createdAt:  new Date().toISOString(),
    }

    setPosts((prev) => {
      const update = prev.map((post) => {
        if(post.postId === newComment.postId) {
          return {
            ...post,
            comments: [newComment, ...(post.comments || [])]
          }
        }
        return post
      })
      savePost(update)
      return update
    })
  }

  const deleteComment = (commentId: string) => {
    if(!commentId) return
    setPosts((prev) => {
      const update = prev.map((post) => {
         const hasComment = post.comments?.some((c) => c.id === commentId)

         if(hasComment) {
          return {
            ...post,
            comments: (post.comments || []).filter((c) => c.id !== commentId)
          }
        }
        return post
      })
      savePost(update)
      return update
    })
  }

  const toggleLikePost = async (postId: string, currentUserId: string) => {
    if(!postId || !currentUserId) return;

    setPosts((prev) => {
      const update = prev.map((post) => {
        if(post.postId !== postId) return post;

        const likedUsers = post.likedUsers || [];
        const isAlreadyLiked = likedUsers.includes(currentUserId);
        const newLikedUsers = isAlreadyLiked
        ? likedUsers.filter((id) => id !== currentUserId)
        : [...likedUsers, currentUserId];

        return {
          ...post,
          likedUsers: newLikedUsers,
          likeCount: newLikedUsers.length,
          isLiked: !isAlreadyLiked,
        };

      });

      savePost(update);
      return update;

    });
  };

  return (
    <PostContext.Provider
    value={{
      posts,
      draftPosts,
      addPost,
      toggleLikePost,
      addComment,
      deletePost,
      toDraftPost,
      deleteComment,
      toPublishPost
    }}
    >
    {children}
    </PostContext.Provider>
  )
}

export function usePost() {
  const context = useContext(PostContext)
  if(!context) {
    throw new Error("usePostを使用するためにはPostProviderで囲んでください")
  }
  return context
}