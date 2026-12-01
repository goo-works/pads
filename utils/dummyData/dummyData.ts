import { type User } from '@/types/user' 

const myID = "@785cdacc"

// 1. 「フォロー中（自分がフォローしている人）」のダミーデータ
export const DummyFollowingUsers: User[] = [
  {
    userId: "@kenta_gg",
    userName: "kenta_gg",
    email: "kenta@example.com",
    plan: "Standard",
    avatarSrc: "https://picsum.photos/200/300", // 💡 ランダム画像
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "Dead by Daylightメインで配信してます！",
    tags: "DBD,キル集",
    followers: [myID], // 💡 自分がフォローしているので、相手のフォロワー欄に自分がいる状態
    following: [myID, "@user_b"]
  },
  {
    userId: "@yamada_apex",
    userName: "yamada_apex",
    email: "yamada@example.com",
    plan: "Premium",
    avatarSrc: "https://picsum.photos/200/300",
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "Apexのクリップを投稿しています。最高ランクマスター。",
    tags: "Apex,ソロスク",
    followers: [myID],
    following: []
  },
  {
    userId: "@satou_dbd",
    userName: "satou_dbd",
    email: "satou@example.com",
    plan: "Standard",
    avatarSrc: "https://picsum.photos/200/300",
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "サバイバー専門です。お気軽にフォローしてください！",
    tags: "DBD,エンジョイ",
    followers: [myID],
    following: ["@kenta_gg"]
  }
];

// 2. 「フォロワー（自分をフォローしてくれている人）」のダミーデータ
export const DummyFollowersUsers: User[] = [
  {
    userId: "@taka_stream",
    userName: "taka_stream",
    email: "taka@example.com",
    plan: "Standard",
    avatarSrc: "https://picsum.photos/200/300",
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "色々なゲームのキル集を作ってます。",
    tags: "FPS,キル集",
    followers: [],
    following: [myID] // 💡 相手が自分をフォローしてくれている状態
  },
  {
    userId: "@fps_charlie",
    userName: "fps_charlie",
    email: "charlie@example.com",
    plan: "Premium",
    avatarSrc: "https://picsum.photos/200/300",
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "海外のValorantクリップ翻訳。クリップ募集中！",
    tags: "Valorant,翻訳",
    followers: [],
    following: [myID]
  },
  {
    userId: "@neon_vlog",
    userName: "neon_vlog",
    email: "neon@example.com",
    plan: "Standard",
    avatarSrc: "https://picsum.photos/200/300",
    coverSrc: "https://picsum.photos/200/300",
    selfIntroduction: "のんびり雑談配信。ゲーム初心者です🔰",
    tags: "雑談,初心者",
    followers: [],
    following: []
  }
];
