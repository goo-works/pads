"use client";

import BottomNav from "@/components/BottomNav/BottomNav";
import styles from "@/screens/Post/Post.module.css";
import PageHeader from "@/components/PageHeader/PageHeader";
import HeaderBg from "@/components/HeaderBg/HeaderBg";
import MediaSelector from "@/components/MediaSelector/MediaSelector";
import DescriptionField from "@/components/DescriptionField/DescriptionField";
import TagField from "@/components/TagField/TagField";
import LoadingScreen from "@/components/LoadingScreen/LoadingScreen";
import { usePostForm } from "@/hooks/usePostForm";
import { useAuth } from "@/context/AuthContext/AuthContext";
import AuthError from "@/components/Auth/AuthError/AuthError";
import { MAX_DESC_LENGTH, MAX_TAGS_LENGTH } from "@/hooks/usePostForm";

export default function Post() {
  const { serverError } = useAuth();
  const {
    previewThumbnailUrl,
    description,
    loading,
    tags,
    tagCount,
    handleSubmit,
    handleThumbnailSelect,
    handleVideoSelect,
    setDescription,
    handleTagsChange,
  } = usePostForm();

  return (
    <div className={styles.root}>
      {/* 投稿送信中だけ全画面ローディングを演出 */}
      {loading && (
        <LoadingScreen label="UPLOADING CLIP..." duration={1200} />
      )}

      <div className="inner">
        {serverError && <AuthError message={serverError} />}

        <HeaderBg />

        <PageHeader
          title="クリップを投稿"
          variant="post"
          handleSubmit={handleSubmit}
        />

        <form
          id="post-form"
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit?.();
          }}
        >
          <MediaSelector
            previewThumbnailUrl={previewThumbnailUrl}
            loading={loading}
            onThumbnailSelect={handleThumbnailSelect}
            onVideoSelect={handleVideoSelect}
          />

          <DescriptionField
            value={description}
            maxLength={MAX_DESC_LENGTH}
            disabled={loading}
            onChange={setDescription}
          />

          {/* ③ タグ入力（個数カウント付き） */}
          <TagField
            value={tags}
            count={tagCount}
            maxCount={MAX_TAGS_LENGTH}
            disabled={loading}
            onChange={handleTagsChange}
          />
        </form>

        <BottomNav />
      </div>
    </div>
  );
}
