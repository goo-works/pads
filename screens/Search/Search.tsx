"use client";

import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav/BottomNav";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import PageHeader from "@/components/PageHeader/PageHeader";
import Tab from "@/components/Tab/Tab";
import styles from "@/screens/Search/Search.module.css";
import SearchForm from "@/components/SearchForm/SearchForm";
import SearchFormWrapper from "@/components/SearchFormWrapper/SearchFormWrapper";
import BackButton from "@/components/BackButton/BackButton";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import ListFlexWrapper from "@/components/ListFlexWrapper/ListFlexWrapper";
import ListItemCard from "@/components/ListItemCard/ListItemCard";
import { useUser } from "@/context/UserContext/UserContext";
import { usePost } from "@/context/PostContext/PostContext";
import CardFlexWrapper from "@/components/CardFlexWrapper/CardFlexWrapper";
import VideoCard from "@/components/VideoCard/VideoCard";

const tabArray = [
  {
    id: 1,
    name: "ユーザー",
    variant: "user",
  },
  {
    id: 2,
    name: "投稿",
    variant: "post",
  },
] as const;

export default function Search() {
  const { setScreen } = useScreen();
  const { users, currentUser, toggleFollowUser } = useUser();
  const { posts } = usePost();

  const [isActive, setIsActive] = useState<"user" | "post">("user");
  const [inputField, setInputField] = useState<string>("");
  const [isOpenComment, setIsOpenComment] = useState<boolean>(false);
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const keyword = inputField.trim().toLowerCase();

  const filteredUsers = useMemo(() => {
    return users.filter(
      (user) =>
        user.userId !== currentUser?.userId &&
        user.userName.toLowerCase().includes(keyword)
    );
  }, [users, currentUser?.userId, keyword]);

  const filteredPosts = useMemo(() => {
    return posts.filter(
      (post) =>
        post.postDescription.toLowerCase().includes(keyword) ||
        post.postTags.some((tag) => tag.toLowerCase().includes(keyword))
    );
  }, [posts, keyword]);

  const placeholderContent = () => {
    switch (isActive) {
      case "user":
        return "ユーザー名を検索する";
      case "post":
        return "投稿テキストを検索する";
      default:
        return "";
    }
  };

  return (
    <div className={styles.root}>
      <HeaderBg />

      <div className="wrapper">
        <div className="inner">
          <BackButton onBack={() => setScreen("home")} />

          <PageHeader title="検索" variant="notice" />

          <header className={styles.header}>
            <SearchFormWrapper>
              <SearchForm
                inputField={inputField}
                setInputField={setInputField}
                placeholder={placeholderContent()}
              />
            </SearchFormWrapper>
          </header>

          <Tab
            tabArray={tabArray}
            isActive={isActive}
            setIsActive={setIsActive}
          />

          {isActive === "user" && (
            <ListFlexWrapper>
              {filteredUsers.map((user) => (
                <ListItemCard
                  key={user.userId}
                  mode="follow"
                  data={{
                    id: user.userId,
                    createdAt: "",
                    unread: 0,
                    read: true,
                    variant: "follow",
                    sender: user,
                    isFollowing:
                      currentUser?.following.includes(user.userId) ?? false,
                    onFollowToggle: () => {
                      if (currentUser?.userId) {
                        toggleFollowUser(user.userId, currentUser.userId);
                      }
                    },
                  }}
                />
              ))}
            </ListFlexWrapper>
          )}

          {isActive === "post" && (
            <CardFlexWrapper
              isOpenComment={isOpenComment}
              setIsOpenComment={setIsOpenComment}
              activePostId={activePostId}
            >
              {filteredPosts.map((post) => (
                <VideoCard
                  key={post.postId}
                  post={post}
                  onOpenComment={() => {
                    setActivePostId(post.postId);
                    setIsOpenComment(true);
                  }}
                />
              ))}
            </CardFlexWrapper>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
