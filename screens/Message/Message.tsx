"use client";

import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav/BottomNav";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import PageHeader from "@/components/PageHeader/PageHeader";
import Tab from "@/components/Tab/Tab";
import styles from "@/screens/Message/Message.module.css";
import SearchForm from "@/components/SearchForm/SearchForm";
import SearchFormWrapper from "@/components/SearchFormWrapper/SearchFormWrapper";
import ListItemCard from "@/components/ListItemCard/ListItemCard";
import ListFlexWrapper from "@/components/ListFlexWrapper/ListFlexWrapper";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { getAvatarUrl } from "@/utils/avatar";

const tabArray = [
  {
    id: 1,
    name: "すべて",
    variant: "all",
  },
  {
    id: 2,
    name: "フォロー中",
    variant: "follow",
  },
  {
    id: 3,
    name: "グループ",
    variant: "group",
  },
] as const;

const MessageArray = [
  {
    id: "1",
    userAvatar: getAvatarUrl("riku_fps"),
    userName: "riku_fps",
    text: "さっきのクラッチシーン鳥肌立ちました！使用してるマウスとDPI教えてもらえますか？",
    createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    unread: 2,
    read: false,
    category: "follow",
  },
  {
    id: "2",
    userAvatar: getAvatarUrl("haruka_val"),
    userName: "haruka_val",
    text: "今日の22時からランク回すんですけど、あと1枠空いてるのでよかったら一緒にどうですか？",
    createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    unread: 1,
    read: false,
    category: "follow",
  },
  {
    id: "3",
    userAvatar: getAvatarUrl("週末カスタム練習グループ"),
    userName: "週末カスタム練習グループ",
    text: "明日のカスタムマッチの集合時間は20:45に変更になりました！確認お願いします！",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    unread: 4,
    read: false,
    category: "group",
  },
  {
    id: "4",
    userAvatar: getAvatarUrl("sora_montage"),
    userName: "sora_montage",
    text: "キル集のBGMとトランジションの繋ぎ方めっちゃ綺麗ですね！編集ソフト何使ってますか？",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    unread: 0,
    read: true,
    category: "follow",
  },
  {
    id: "5",
    userAvatar: getAvatarUrl("Team PADS スクリム連絡"),
    userName: "Team PADS スクリム連絡",
    text: "今週の対戦相手チームのDiscordリンク共有しておきますね。",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 14).toISOString(),
    unread: 0,
    read: true,
    category: "group",
  },
  {
    id: "6",
    userAvatar: getAvatarUrl("mio_support"),
    userName: "mio_support",
    text: "先ほどはキャリーありがとうございました！またタイミング合うときぜひ誘ってください！",
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    unread: 0,
    read: true,
    category: "follow",
  },
];

export default function Message() {
  const [isActive, setIsActive] = useState<"all" | "follow" | "group">("all");
  const { setScreen } = useScreen();
  const [inputField, setInputField] = useState<string>("");

  const filterContents = useMemo(() => {
    const keyword = inputField.trim().toLowerCase();
    return MessageArray.filter((item) => {
      const matchTab = isActive === "all" || item.category === isActive;
      const matchText =
        item.text.toLowerCase().includes(keyword) ||
        item.userName.toLowerCase().includes(keyword);
      return matchTab && matchText;
    });
  }, [inputField, isActive]);

  return (
    <div className={styles.root}>
      <div className="wrapper">
        <div className="inner">
          <HeaderBg />

          <PageHeader
            title="メッセージ"
            variant="message"
            handleSubmit={() => setScreen("createMessage")}
          />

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
              const cardData = {
                id: user.id,
                createdAt: user.createdAt,
                unread: user.unread,
                read: user.read,
                variant: "comment" as const,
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
                commentText: user.text,
              };

              return <ListItemCard key={user.id} mode="message" data={cardData} />;
            })}
          </ListFlexWrapper>

          <BottomNav />
        </div>
      </div>
    </div>
  );
}
