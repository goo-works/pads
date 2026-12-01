export type Comment = {
  id: string
  postId: string
  content: string
  userId: string
  userName: string
  createdAt: string
}

export type PostInfo = {
  comments?: Comment[]
  postId: string
  postName: string
  postDescription: string
  postTags: string[]
  userId: string
  likeCount: number
  isLiked: boolean
  likedUsers?: string[] 
  createdAt: string
  selectedFile: File | null
  videoUrl: string | null 
  thumbnailUrl: string | null
}