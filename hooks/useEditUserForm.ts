import { useAuth } from "@/context/AuthContext/AuthContext";
import { useScreen } from "@/context/ScreenContext/ScreenContext";
import { useUser } from "@/context/UserContext/UserContext";
import { useEffect, useState } from "react";

export const MAX_NAME_LENGTH = 20;
export const MAX_BIO_LENGTH = 150;
export const MAX_USER_TAGS = 5;
export const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

const fileToBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (error) => reject(error);
  });
};

export function useEditUserForm() {

  const { setScreen } = useScreen();
  const { currentUser, currentId, updateUserInfo } = useUser();
  const { updateUserName } = useAuth();

  const initialTagsText = Array.isArray(currentUser?.tags) ? currentUser.tags.join(" ") : currentUser?.tags || "";
  const [userName, setUserName] = useState(currentUser?.userName || "");
  const [selfIntroduction, setSelfIntroduction] = useState(currentUser?.selfIntroduction || "");
  const [tagsText, setTagsText] = useState(initialTagsText);

  const [avatar, setAvatar] = useState<string | null>(
  currentUser?.avatarSrc || null
  );
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [cover, setCover] = useState<string | null>(
  currentUser?.coverSrc || null
  );
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);

  useEffect(() => {
    return () => {
      if(avatar?.startsWith("blob:")) {
        URL.revokeObjectURL(avatar)
      }
    }
  },[avatar]);

  useEffect(() => {
    return () => {
      if(cover?.startsWith("blob:")) {
        URL.revokeObjectURL(cover)
      }
    }
  },[cover]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {

    const { name, files } = e.target;
    const file = files?.[0];
    if(!file) return;

    if(file.size > MAX_IMAGE_SIZE) {
      alert("ファイルサイズが大きすぎます。2MB以下の画像を選択してください。");
      e.currentTarget.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if(name === "cover") {
      setCover(previewUrl);
      setCoverFile(file)
    } else if (name === "avatar") {
      setAvatar(previewUrl);
      setAvatarFile(file);
    }

    e.currentTarget.value = "";

  }

  const handleBioChange = (value: string) => {
    if (value.length <= MAX_BIO_LENGTH) {
      setSelfIntroduction(value);
    }
  };

  const tagCount = tagsText.split(/\s+/).filter(Boolean).length;

  const handleTagsChange = (value: string) => {
    const nextTags = value.split(/\s+/).filter(Boolean);
    if (nextTags.length <= MAX_USER_TAGS) {
      setTagsText(value);
    }
  }

  const handleNameChange = (value: string) => {
    if (value.length <= MAX_NAME_LENGTH) {
      setUserName(value);
    }
  };

  const handleSave = async () => {

    if(!currentId || isSaving) return;

    try {
      setIsSaving(true);

      const finalAvatarSrc = avatarFile ? await fileToBase64(avatarFile) : avatar;
      const finalCoverSrc = coverFile ? await fileToBase64(coverFile) : cover;

       const normalizedTags = tagsText.split(/\s+/).filter(Boolean).join(" ");
       const trimmedName = userName.trim() || "ユーザー";

       await updateUserInfo(currentId, {
        coverSrc: finalCoverSrc ?? undefined,
        avatarSrc: finalAvatarSrc ?? undefined,
        userName: trimmedName,
        selfIntroduction: selfIntroduction,
        tags: normalizedTags,
       });

      if (trimmedName !== currentUser?.userName) {
      await updateUserName(trimmedName);
      }

      setScreen("user");

    } catch (error) {
      console.error("プロフィールの更新に失敗しました", error);
      alert("プロフィールの更新に失敗しました。もう一度お試しください。");
    } finally {
      setIsSaving(false);
    }

  };

  const handleCancel = () => {
    setScreen("user");
  }


  return {
    userName,
    selfIntroduction,
    tagsText,
    tagCount,
    avatar,
    cover,
    isSaving,
    setUserName,
    handleNameChange,
    handleBioChange,
    handleTagsChange,
    handleFileChange,
    handleSave,
    handleCancel
  }

}