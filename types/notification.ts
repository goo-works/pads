export type Notification = {
  id: string;
  type: 'like' | 'comment' | 'follow';
  senderName: string;       
  postId: string;           
  isRead: boolean;     
  avatarSrc?: string     
  createdAt: string;
  postThumbnail?: string;
  isFollowing: boolean
}
