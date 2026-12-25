"use client";

import { useMemo, useState } from "react";
import VideoCard from "@/components/VideoCard/VideoCard";
import Tab from "@/components/Tab/Tab";
import BottomNav from "@/components/BottomNav/BottomNav";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import styles from "@/screens/Home/Home.module.css";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import CardFlexWrapper from "@/components/CardFlexWrapper/CardFlexWrapper";
import { usePost } from "@/context/PostContext/PostContext";
import { useUser } from "@/context/UserContext/UserContext";

const tabArray = [
  {
    id: 1,
    name: "タイムライン",
    variant: "recommend",
  },
  {
    id: 2,
    name: "フォロー",
    variant: "follow",
  },
  {
    id: 3,
    name: "人気",
    variant: "popular",
  },
] as const;

export default function Home() {
  const { posts } = usePost();
  const { currentUser } = useUser();
  const { setScreen } = useScreen();

  const [isActive, setIsActive] = useState<"recommend" | "follow" | "popular">("recommend");
  const [isOpenComment, setIsOpenComment] = useState<boolean>(false);
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const filteredPosts = useMemo(() => {
    return posts
      .filter((post) => {
        if (isActive === "follow") {
          return currentUser?.following?.includes(post.userId);
        }
        return true;
      })
      .sort((a, b) => {
        if (isActive === "popular") {
          return b.likeCount - a.likeCount;
        }
        return 0;
      });
  }, [posts, isActive, currentUser]);

  return (
    <div className={styles.root}>
      <div className="wrapper">
        <div className="inner">
          <HeaderBg />

          <header className={styles.header}>
            <h2 className={styles.headerTitle}>Discover</h2>
            <button
              type="button"
              className={styles.headerSearch}
              aria-label="検索画面を開く"
              onClick={() => setScreen("search")}
            >
              <img src="/assets/icon/search.svg" alt="" />
            </button>
          </header>

          <Tab
            tabArray={tabArray}
            isActive={isActive}
            setIsActive={setIsActive}
          />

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
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
