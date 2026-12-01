"use client";
import { useState } from 'react'
import styles from '@/screens/EditUser/EditUser.module.css'
import { useUser } from '@/context/UserContext/UserContext'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import EditInput from '@/components/Edit/EditInput/EditInput'
import Title from '@/components/Section/title/Title'
import EditTextarea from '@/components/Edit/EditTextarea/EditTextarea'
import Button from '@/components/Button/Button';
import Avatar from '@/components/Avatar/Avatar';
import { Icon } from '@/components/Icon/Icon';
import EditCover from '@/components/Edit/EditCover/EditCover'

// 💡 画像ファイルをBase64文字列に変換するヘルパー関数
const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export default function User() {

  const { setScreen } = useScreen()
  const { currentUser, currentId, updateUserInfo } = useUser();

  const [userName, setUserName] = useState(currentUser?.userName || "");
  const [selfIntroduction, setSelfIntroduction] = useState(currentUser?.selfIntroduction || "") 
  const [tags, setTags] = useState<string[]>(
  typeof currentUser?.tags === 'string'
    ? currentUser.tags.split(/[\s ]+/).filter(Boolean)
    : currentUser?.tags || []
);

  const [avatar, setAvatar] = useState(currentUser?.avatarSrc)
  const [cover, setCover] = useState(currentUser?.coverSrc)
  
  const [avatarFile, setAvatarFile] = useState<File | null>(null)
  const [coverFile, setCoverFile] = useState<File | null>(null)

  const MaxDescLength = 150;
  const MaxTagsLength = 5;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (!files || files.length === 0) return;

    const file = files[0];

    const MAX_SIZE = 2 * 1024 * 1024; 
    if (file.size > MAX_SIZE) {
      alert("ファイルサイズが大きすぎます。2MB以下の画像を選択してください。");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if (name === 'cover') {
      setCover(previewUrl);
      setCoverFile(file);
    } else if (name === 'avatar') {
      setAvatar(previewUrl);
      setAvatarFile(file); 
    }
  };

  const handleSave = async () => {
    if(!currentId) return
    try {
      let finalAvatarSrc = avatar;
      let finalCoverSrc = cover;

      if (avatarFile) {
        finalAvatarSrc = await fileToBase64(avatarFile);
      }
      if (coverFile) {
        finalCoverSrc = await fileToBase64(coverFile);
      }

      await updateUserInfo(currentId, {
        coverSrc: finalCoverSrc,   
        avatarSrc: finalAvatarSrc, 
        userName:  userName,
        selfIntroduction: selfIntroduction,
        tags: tags.join(" "),       
      })
    } catch (error) {
      console.error("プロフィールの更新に失敗しました", error);
    } finally {
      setScreen("user")
    }
  }

  return (
    <div className={styles.root}>

      <div className='wrapper'>

        <EditCover 
        coverSrc={cover || undefined}  
        action={handleFileChange}
        />

        <div className={styles.profile}>

          <div className={styles.profileTop}>

            <div className={styles.avatarWrapper}>
                <Avatar 
                src={avatar || undefined}
                sizeVariant="large"
                profileAvatar={true}
                />

                <label className={styles.avatarEditTrigger}>
                  <span className={styles.avatarEditIcon}>
                    <Icon type="memo" />
                  </span>
                  <input
                    type="file"
                    name="avatar" 
                    accept="image/*"
                    onChange={handleFileChange} 
                    className={styles.avatarEditInput}
                  />
                </label>

            </div>
          
            <div className={styles.profileActions}>
              {!currentUser && (
                <button className={styles.followButton} type="button">
                  フォロー中
                </button>
              )}

            </div>

          </div>

          <div className={styles.flex}>

            <div className={styles.section}>
              <Title title="ユーザーネーム" />
              <EditInput 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              />
            </div>

            <div className={styles.section}>
              <Title title="紹介文" />
              <EditTextarea
              value={selfIntroduction}
              onChange={(e) => setSelfIntroduction(e.target.value)}
              />
            </div>

            <div className={styles.section}>
              <Title title="タグ" />
              <EditInput 
              type="text"
              placeholder="動画編集 クリエーター Shorts"
              value={tags.join(" ")}
              onChange={(e) => {
                const value = e.target.value;

                const nextTags = value.split(/\s+/).filter(Boolean)

                if (nextTags.length <= MaxTagsLength) {
                  setTags(nextTags)
                }
              }}
              />
            </div>

            <div className={styles.buttonWrapper}>
              <Button 
              variant='cancel'
              onClick={() => setScreen("user")}
              >キャンセル</Button>
              <Button 
              variant='default'
              onClick={handleSave}
              >保存</Button>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}
