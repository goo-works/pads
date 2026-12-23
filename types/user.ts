const USER_PLAN = ["Standard","Premium"] as const
type UserPlan = (typeof USER_PLAN)[number]

export type User  = {
  userId: string
  displayId?: string
  userName: string
  email: string
  plan: UserPlan
  avatarSrc?: string 
  coverSrc?: string
  selfIntroduction?: string
  tags?: string
  followers: string[]
  following: string[]
}

export type SystemSender = {
  type: "system"
  userName: string
  avatarSrc?: string
}

export type Sender = User | SystemSender;


// 初期値
export const INITIAL_USER_CONFIG: User = {
  userId: "",
  displayId: `@${crypto.randomUUID().slice(0,8)}`,
  userName: "",
  email: "",
  plan: "Standard",
  avatarSrc: "",
  coverSrc: "",
  selfIntroduction: "",
  tags: "",
  followers: ["@kenta_gg", "@neon_vlog"],
  following: ["@kenta_gg", "@yamada_apex", "@satou_dbd", "@taka_stream", "@fps_charlie", "@neon_vlog"],
};
