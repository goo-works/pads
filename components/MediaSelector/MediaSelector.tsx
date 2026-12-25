"use client";

import styles from "@/components/MediaSelector/MediaSelector.module.css";

type MediaSelectorProps = {
  previewThumbnailUrl: string | null;
  loading: boolean;
  onThumbnailSelect: (file: File) => void;
  onVideoSelect: (file: File) => void;
};

export default function MediaSelector({
  previewThumbnailUrl,
  loading,
  onThumbnailSelect,
  onVideoSelect,
}: MediaSelectorProps) {
  return (
    <div className={styles.videoSection}>
      <div className={styles.videoThumbnail}>
        <label>
          <span className={styles.fileLabel}>
            サムネイルを選択
            <span>なしの場合は自動で設定されます。</span>
          </span>

          <input
            type="file"
            name="thumbnail"
            id="thumbnail"
            className={styles.fileSend}
            accept="image/*"
            disabled={loading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              onThumbnailSelect(file);
              e.currentTarget.value = "";
            }}
          />
        </label>

        {previewThumbnailUrl && (
          <img
            src={previewThumbnailUrl}
            alt=""
            className={styles.previewThumbnail}
          />
        )}
      </div>

      <div className={styles.videoSelect}>
        <label>
          <span className={styles.fileLabel}>
            動画を選択
            <span>最大1分30秒</span>
          </span>

          <input
            type="file"
            name="video"
            id="video"
            className={styles.fileSend}
            accept="video/*"
            disabled={loading}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              onVideoSelect(file);
              e.currentTarget.value = "";
            }}
          />
        </label>
      </div>
    </div>
  );
}
