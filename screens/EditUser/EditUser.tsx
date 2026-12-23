"use client";
import styles from '@/screens/EditUser/EditUser.module.css'
import EditInput from '@/components/Edit/EditInput/EditInput'
import Title from '@/components/Section/title/Title'
import EditTextarea from '@/components/Edit/EditTextarea/EditTextarea'
import Button from '@/components/Button/Button';
import Avatar from '@/components/Avatar/Avatar';
import { Icon } from '@/components/Icon/Icon';
import EditCover from '@/components/Edit/EditCover/EditCover'
import { useEditUserForm } from '@/hooks/useEditUserForm';

export default function User() {

  const {  
    userName,
    selfIntroduction,
    tagsText,
    avatar,
    cover,
    isSaving,
    setUserName,
    handleBioChange,
    handleTagsChange,
    handleFileChange,
    handleSave,
    handleCancel } = useEditUserForm();

  return (
    <div className={styles.root}>

      <div className='wrapper'>

        <EditCover 
        coverSrc={cover || null}  
        action={handleFileChange}
        />

        <div className={styles.profile}>

          <div className={styles.profileTop}>

            <div className={styles.avatarWrapper}>
                <Avatar 
                src={avatar || null}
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
              onChange={(e) => handleBioChange(e.target.value)}
              />
            </div>

            <div className={styles.section}>
              <Title title="タグ" />
              <EditInput 
              type="text"
              placeholder="動画編集 クリエーター Shorts"
              value={tagsText}
              onChange={(e) => handleTagsChange(e.target.value)}
              />
            </div>

            <div className={styles.buttonWrapper}>
              <Button 
              variant='cancel'
              onClick={handleCancel}
              >キャンセル</Button>
              <Button 
              variant='default'
              onClick={handleSave}
              disabled={isSaving}
              >{isSaving ? "保存中..." : "保存"}</Button>
            </div>

          </div>

        </div>

      </div>

    </div>
  )
}
