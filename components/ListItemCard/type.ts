import type { SystemSender, User } from "@/types/user"

type BaseListItemData = {
  id: string
  createdAt: string
  unread: number
  read: boolean
}

export type NiceItemData = BaseListItemData & {
  variant: "nice"
  sender: User
}

export type CommentItemData = BaseListItemData & {
  variant: "comment"
  sender: User
  commentText: string
}

export type FollowItemData = BaseListItemData & {
  variant: "follow"
  sender: User
  isFollowing: boolean
  onFollowToggle: () => void
}

export type SystemItemData = BaseListItemData & {
  variant: "system"
  sender: SystemSender  
  text: string
}

export type ListItemData =
  | NiceItemData
  | CommentItemData
  | FollowItemData
  | SystemItemData