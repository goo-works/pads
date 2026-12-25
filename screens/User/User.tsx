"use client";

import { useMemo, useState } from "react";
import BottomNav from "@/components/BottomNav/BottomNav";
import Tab from "@/components/Tab/Tab";
import styles from "@/screens/User/User.module.css";
import VideoCard from "@/components/VideoCard/VideoCard";
import { Icon } from "@/components/Icon/Icon";
import CardFlexWrapper from "@/components/CardFlexWrapper/CardFlexWrapper";
import Tag from "@/components/Tag/Tag";
import TagFlexWrapper from "@/components/TagFlexWrapper/TagFlexWrapper";
import { useUser } from "@/context/UserContext/UserContext";
import { usePost } from "@/context/PostContext/PostContext";
import MoreOptionsBtn, { type MenuListType } from "@/components/MoreOptionsBtn/MoreOptionsBtn";
import MoreOptionsBtnWrapper from "@/components/MoreOptionsBtnWrapper/MoreOptionsBtnWrapper";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import Avatar from "@/components/Avatar/Avatar";
import { DummyFollowersUsers } from "@/utils/dummyData/dummyData";
import { useAuth } from "@/context/AuthContext/AuthContext";

const tabArray = [
  {
    id: 1,
    name: "クリップ",
    variant: "clip",
  },
  {
    id: 2,
    name: "いいね",
    variant: "nice",
  },
  {
    id: 3,
    name: "下書き",
    variant: "draft",
  },
] as const;

export default function User() {
  const { setScreen, setIsActive: screenSetIsActive } = useScreen();
  const { currentUser } = useUser();
  const { posts, draftPosts } = usePost();
  const { logout } = useAuth();

  const [isActive, setIsActive] = useState<"clip" | "nice" | "draft">("clip");
  const [isMenu, setIsMenu] = useState<boolean>(false);
  const [isOpenComment, setIsOpenComment] = useState<boolean>(false);
  const [activePostId, setActivePostId] = useState<string | null>(null);

  const tagArray = Array.isArray(currentUser?.tags)
    ? currentUser.tags
    : currentUser?.tags
    ? currentUser.tags.split(/\s+/).filter(Boolean)
    : [];

  const isFollow = currentUser?.following?.length || 0;
  const isFollower = DummyFollowersUsers.filter((user) =>
    user.following.includes(currentUser?.userId || "")
  ).length;

  const handleLogout = async () => {
    await logout();
    screenSetIsActive("home");
    setScreen("start");
  };

  const menuArray: MenuListType[] = [
    {
      id: 1,
      text: "プロフィールを編集する",
      action: () => setScreen("editUser"),
    },
    {
      id: 2,
      text: "ログアウト",
      action: () => handleLogout(),
    },
  ];

  const displayPosts = useMemo(() => {
    const myPosts = posts.filter((post) => post.userId === currentUser?.userId);
    const likedPosts = posts.filter((post) =>
      post.likedUsers?.includes(currentUser?.userId || "")
    );
    const draftMyPosts = draftPosts.filter(
      (post) => post.userId === currentUser?.userId
    );

    switch (isActive) {
      case "clip":
        return myPosts;
      case "nice":
        return likedPosts;
      case "draft":
        return draftMyPosts;
      default:
        return myPosts;
    }
  }, [isActive, posts, draftPosts, currentUser]);

  return (
    <div className={styles.root}>
      <div className="wrapper">
        <div className="inner">
          <div className={styles.cover}>
            {currentUser?.coverSrc && <img src={currentUser.coverSrc} alt="" />}
          </div>

          <div className={styles.profile}>
            <div className={styles.profileTop}>
              <Avatar
                src={currentUser?.avatarSrc}
                sizeVariant="large"
                profileAvatar={true}
              />

              <div className={styles.profileActions}>
                <MoreOptionsBtnWrapper>
                  <button
                    className={styles.messageButton}
                    type="button"
                    onClick={() => setIsMenu((prev) => !prev)}
                  >
                    <Icon type="setting" />
                  </button>

                  <MoreOptionsBtn
                    menuList={menuArray}
                    isMenu={isMenu}
                    setIsMenu={setIsMenu}
                  />
                </MoreOptionsBtnWrapper>
              </div>
            </div>

            <div className={styles.profileInfo}>
              <div className={styles.name}>
                {currentUser?.userName || "ゲストユーザー"}
              </div>

              <p className={styles.username}>
                {currentUser?.displayId || "guest"}
              </p>

              <p className={styles.bio}>
                {currentUser?.selfIntroduction || "自己紹介が未設定です。"}
              </p>
            </div>

            {tagArray.length > 0 && (
              <TagFlexWrapper plus={false}>
                {tagArray.map((tag, index) => (
                  <Tag key={index} name={tag} />
                ))}
              </TagFlexWrapper>
            )}

            <div className={styles.stats}>
              <div>
                <strong>{isFollow}</strong>
                <span>フォロー</span>
              </div>

              <div>
                <strong>{isFollower}</strong>
                <span>フォロワー</span>
              </div>
            </div>

            <Tab
              tabArray={tabArray}
              isActive={isActive}
              setIsActive={setIsActive}
            />
          </div>

          <CardFlexWrapper
            isOpenComment={isOpenComment}
            setIsOpenComment={setIsOpenComment}
            activePostId={activePostId}
          >
            {displayPosts.map((post) => (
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
