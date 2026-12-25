"use client";

import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav/BottomNav";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import PageHeader from "@/components/PageHeader/PageHeader";
import styles from "@/screens/Notice/Notice.module.css";
import Tab from "@/components/Tab/Tab";
import SearchForm from "@/components/SearchForm/SearchForm";
import SearchFormWrapper from "@/components/SearchFormWrapper/SearchFormWrapper";
import ListItemCard from "@/components/ListItemCard/ListItemCard";
import type { ListItemData } from "@/components/ListItemCard/type";
import ListFlexWrapper from "@/components/ListFlexWrapper/ListFlexWrapper";
import { getAvatarUrl } from "@/utils/avatar";

const tabArray = [
  { id: 1, name: "すべて", variant: "all" },
  { id: 2, name: "いいね", variant: "nice" },
  { id: 3, name: "コメント", variant: "comment" },
  { id: 4, name: "フォロー", variant: "follow" },
  { id: 5, name: "システム", variant: "system" },
] as const;

const NoticeArray = [
  {
    id: "1",
    userAvatar: getAvatarUrl("riku_fps"),
    userName: "riku_fps",
    text: "あなたの投稿にいいねしました",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    unread: 1,
    read: false,
    variant: "nice",
  },
  {
    id: "2",
    userAvatar: getAvatarUrl("haruka_val"),
    userName: "haruka_val",
    text: "このピークのタイミング完璧すぎる！クリップ保存しました！",
    createdAt: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
    unread: 1,
    read: false,
    variant: "comment",
  },
  {
    id: "3",
    userAvatar: getAvatarUrl("sora_montage"),
    userName: "sora_montage",
    text: "あなたをフォローしました",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    unread: 0,
    read: true,
    variant: "follow",
  },
  {
    id: "4",
    userAvatar: "",
    userName: "PADS運営チーム",
    text: "新機能：動画投稿時のサムネイル自動生成に対応しました。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    unread: 1,
    read: false,
    variant: "system",
  },
  {
    id: "5",
    userAvatar: getAvatarUrl("mio_support"),
    userName: "mio_support",
    text: "立ち回りの解説すごく分かりやすかったです！次回も楽しみにしてます！",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    unread: 0,
    read: true,
    variant: "comment",
  },
  {
    id: "6",
    userAvatar: getAvatarUrl("yuto_apex"),
    userName: "yuto_apex",
    text: "あなたの投稿にいいねしました",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 20).toISOString(),
    unread: 0,
    read: true,
    variant: "nice",
  },
  {
    id: "7",
    userAvatar: getAvatarUrl("kana_clip"),
    userName: "kana_clip",
    text: "あなたをフォローしました",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 36).toISOString(),
    unread: 0,
    read: true,
    variant: "follow",
  },
  {
    id: "8",
    userAvatar: "",
    userName: "システムインフォ",
    text: "コミュニティガイドラインが更新されました。設定画面よりご確認ください。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    unread: 0,
    read: true,
    variant: "system",
  },
];

export default function Notice() {
  const [isActive, setIsActive] = useState<
    "all" | "nice" | "comment" | "follow" | "system"
  >("all");
  const [inputField, setInputField] = useState<string>("");

  const displayContents = useMemo(() => {
    if (isActive === "all") return NoticeArray;
    return NoticeArray.filter((item) => item.variant === isActive);
  }, [isActive]);

  const keyword = inputField.trim().toLowerCase();

  const filterContents = useMemo(() => {
    return displayContents.filter(
      (item) =>
        item.text.toLowerCase().includes(keyword) ||
        item.userName.toLowerCase().includes(keyword)
    );
  }, [displayContents, keyword]);

  return (
    <div className={styles.root}>
      <div className="wrapper">
        <div className="inner">
          <HeaderBg />
          <PageHeader title="通知" variant="notice" />

          <SearchFormWrapper>
            <SearchForm
              inputField={inputField}
              setInputField={setInputField}
              placeholder="テキストで検索する"
            />
          </SearchFormWrapper>

          <Tab
            tabArray={tabArray}
            isActive={isActive}
            setIsActive={setIsActive}
          />

          <ListFlexWrapper>
            {filterContents.map((user) => {
              const baseCard = {
                id: user.id,
                createdAt: user.createdAt,
                unread: user.unread,
                read: user.read,
                sender: {
                  userId: user.userName,
                  userName: user.userName,
                  avatarSrc: user.userAvatar,
                  email: "",
                  plan: "Standard" as const,
                  followers: [],
                  following: [],
                  coverSrc: "",
                  selfIntroduction: "",
                  tags: "",
                },
              };

              const extraProperties = (() => {
                switch (user.variant) {
                  case "nice":
                    return { variant: "nice" as const };
                  case "comment":
                    return {
                      variant: "comment" as const,
                      commentText: user.text,
                    };
                  case "follow":
                    return {
                      variant: "follow" as const,
                      isFollowing: false,
                      onFollowToggle: () => {},
                    };
                  case "system":
                    return {
                      variant: "system" as const,
                      text: user.text,
                      sender: {
                        userName: user.userName,
                        avatarSrc: user.userAvatar,
                      },
                    };
                  default:
                    return { variant: "system" as const, text: user.text };
                }
              })();

              const cardData = { ...baseCard, ...extraProperties } as ListItemData;

              return <ListItemCard key={user.id} mode="notice" data={cardData} />;
            })}
          </ListFlexWrapper>

          <BottomNav />
        </div>
      </div>
    </div>
  );
}

