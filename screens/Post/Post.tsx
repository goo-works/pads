"use client";

import { useEffect, useRef, useState } from 'react'
import { usePost } from '@/context/PostContext/PostContext'
import BottomNav from '@/components/BottomNav/BottomNav'
import styles from '@/screens/Post/Post.module.css'
import PageHeader from '@/components/PageHeader/PageHeader'
import HeaderBg from '@/components/HeaderBg/HeaderBg'
import { generateVideoThumbnail } from '@/utils/video'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import { useAuth } from '@/context/AuthContext/AuthContext'

export default function Post() {

  const { setScreen, setIsActive } = useScreen()
  const { addPost } = usePost()
  const { user } = useAuth()

  const [customThumbnail, setCustomThumbnail] = useState<File | null>(null)
  const [previewThumbnailUrl, setPreviewThumbnailUrl] = useState<string | null>(null)
  const [videoFile, setVideoFile] = useState<File | null>(null)
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState("");
  const [loading, setLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const thumbnailRequestId = useRef(0)

  useEffect(() => {
    return () => {
      if (previewThumbnailUrl?.startsWith('blob:')) {
        URL.revokeObjectURL(previewThumbnailUrl)
      }
    }
  }, [previewThumbnailUrl])

  const MaxDescLength = 150;
  const MaxTagsLength = 5;

  const tagArray = tags.split(/\s+/).filter(Boolean)

  if(!user)  return null;

  const handleFileSelect = async (file: File) => {
    setErrorMessage('')

    const MAX_FILE_SIZE = 50 * 1024 * 1024
    const requestId = ++thumbnailRequestId.current

    if (file.size > MAX_FILE_SIZE) {
      setErrorMessage(
        '動画のサイズが大きすぎます。50MB以下のクリップを選択してください'
      )
      setVideoFile(null)
      if (!customThumbnail) setPreviewThumbnailUrl(null)
      return
    }

    setVideoFile(file)
    if (!customThumbnail) setPreviewThumbnailUrl(null)

    try {
      const autoGenerateUrl = await generateVideoThumbnail(file)
      if (requestId === thumbnailRequestId.current && !customThumbnail) {
        setPreviewThumbnailUrl(autoGenerateUrl)
      }
    } catch (error) {
      console.error('サムネイルの自動生成に失敗しました:', error)
      if (requestId === thumbnailRequestId.current && !customThumbnail) {
        setPreviewThumbnailUrl(null)
        setErrorMessage('サムネイルを自動で作成できませんでした。画像を選択してください。')
      }
    }
  }

  const handleThumbnailSelect = (imageFile: File) => {
    setErrorMessage('')
    thumbnailRequestId.current += 1
    setCustomThumbnail(imageFile)

    const previewUrl = URL.createObjectURL(imageFile)
    setPreviewThumbnailUrl(previewUrl)
  }

  const handleSubmit = async () => {
    setErrorMessage('')

    if (!videoFile) {
      setErrorMessage('動画を選択してください')
      return
    }

    if (!description.trim()) {
      setErrorMessage('クリップについて入力してください')
      return
    }

    try {
      setLoading(true)

      await addPost(
        user.userId, 
        user.userName,
        description, 
        tagArray, 
        videoFile,
        customThumbnail
      )

      setTags('')
      setVideoFile(null)
      setDescription('')
      setCustomThumbnail(null)
      setPreviewThumbnailUrl(null)
      setScreen("home")
      setIsActive("home")
    } catch {
      setErrorMessage(
        '動画の投稿に失敗しました。もう一度試してください。'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.root}>
      <div className="inner">
        <HeaderBg />

        <PageHeader
          title="クリップを投稿"
          variant="post"
          handleSubmit={handleSubmit}
        />

        <form
          id="post-form"
          onSubmit={(e) => {
            e.preventDefault()
            handleSubmit()
          }}
        >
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
                    const file = e.target.files?.[0]

                    if (!file) return

                    handleThumbnailSelect(file)
                    e.currentTarget.value = ''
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
                  onChange={(e) => {
                    const file = e.target.files?.[0]

                    if (!file) return

                    handleFileSelect(file)
                  }}
                />
              </label>
            </div>
          </div>

          {errorMessage && (
            <p className={styles.errorMessage}>
              {errorMessage}
            </p>
          )}

          <div className={styles.section}>
            <h2>クリップについて</h2>

            <div className={styles.textareaWrapper}>
              <textarea
                className={styles.textarea}
                placeholder="このクリップについて自由に書いてください。"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={MaxDescLength}
              />

              <span className={styles.characterCount}>
                <span
                  className={
                    description.length >= MaxDescLength
                      ? styles.red
                      : ''
                  }
                >
                  {description.length}
                </span>{' '}
                / {MaxDescLength}
              </span>
            </div>
          </div>

          <div className={styles.section}>
            <h2>タグ<span>(半角スペース区切り)</span></h2>


            <div className={styles.tagFieldWrapper}>
              <input 
              className={styles.tagField}
              type="text"
              placeholder="動画編集 クリエーター Shorts"
              value={tags}
              onChange={(e) => {
                const value = e.target.value

                const nextTags = value
                  .split(/\s+/)
                  .filter(Boolean)

                if (nextTags.length <= MaxTagsLength) {
                  setTags(value)
                }
              }}
              disabled={loading} />

              <span className={styles.characterCount}>
                <span
                  className={
                    tagArray.length >= MaxTagsLength
                      ? styles.red
                      : ''
                  }
                >
                  {tagArray.length}
                </span>{' '}
                / {MaxTagsLength}
              </span>

            </div>

          </div>
        </form>

        <BottomNav />
      </div>
    </div>
  )
}