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
import { DummyFollowingUsers, DummyFollowersUsers } from "@/utils/dummyData/dummyData";
import BackButton from "@/components/BackButton/BackButton";
import { useScreen } from "@/context/ScreenContext/ScreenContext";

const tabArray = [
  {
    id: 1,
    name: "フォロー",
    variant: "follow",
  },
  {
    id: 2,
    name: "フォロワー",
    variant: "follower",
  },
] as const;

export default function Connections() {
  const [isActive, setIsActive] = useState<"follow" | "follower">("follow");
  const [inputField, setInputField] = useState<string>("");
  const { setScreen } = useScreen();

  const displayUser = useMemo(() => {
    switch (isActive) {
      case "follow":
        return DummyFollowingUsers;
      case "follower":
        return DummyFollowersUsers;
      default:
        return DummyFollowingUsers;
    }
  }, [isActive]);

  const keyword = inputField.trim().toLowerCase();

  const filterUsers = useMemo(() => {
    return displayUser.filter((user) =>
      user.userName.toLowerCase().includes(keyword)
    );
  }, [displayUser, keyword]);

  const handleFollowToggle = (userId: string) => {
    console.log(`Toggle follow for ${userId}`);
  };

  return (
    <div className={styles.root}>
      <div className="wrapper">
        <div className="inner">
          <HeaderBg />

          <BackButton onBack={() => setScreen("user")} />

          <PageHeader title="ユーザー" />

          <SearchFormWrapper>
            <SearchForm
              inputField={inputField}
              setInputField={setInputField}
              placeholder="ユーザー名で検索"
            />
          </SearchFormWrapper>

          <Tab
            tabArray={tabArray}
            isActive={isActive}
            setIsActive={setIsActive}
          />

          <ListFlexWrapper>
            {filterUsers.map((user) => {
              const cardData = {
                id: user.userId,
                variant: "follow" as const,
                sender: user,
                createdAt: "",
                unread: 0,
                read: true,
                isFollowing: user.following.includes(user.userId),
                onFollowToggle: () => handleFollowToggle(user.userId),
              };

              return (
                <ListItemCard
                  key={user.userId}
                  mode="follow"
                  data={cardData}
                />
              );
            })}
          </ListFlexWrapper>

          <BottomNav />
        </div>
      </div>
    </div>
  );
}
