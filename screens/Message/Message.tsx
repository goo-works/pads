"use client";
import { useMemo, useState } from 'react'
import BottomNav from '@/components/BottomNav/BottomNav'
import HeaderBg from '@/components/HeaderBg/HeaderBg'
import PageHeader from '@/components/PageHeader/PageHeader'
import Tab from '@/components/Tab/Tab'
import styles from '@/screens/Message/Message.module.css'
import SearchForm from '@/components/SearchForm/SearchForm'
import SearchFormWrapper from '@/components/SearchFormWrapper/SearchFormWrapper'
import ListItemCard from '@/components/ListItemCard/ListItemCard'
import ListFlexWrapper from '@/components/ListFlexWrapper/ListFlexWrapper'
import { useScreen } from '@/context/ScreenContext/ScreenContext'

  const tabArray = [
    {
      id: 1,
      name: "すべて",
      variant: "all"
    },
    {
      id: 2,
      name: "フォロー中",
      variant: "follow"
    },
    {
      id: 3,
      name: "グループ",
      variant: "group"
    },
  ] as const
  const MessageArray = [
   {
      id: "1",
      userAvatar: "https://picsum.photos/200/300",
      userName: "kenta_gg",
      text: "このクリップめっちゃ良かったです！感度の詳細設定って公開されてますか？",
      createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10分前
      unread: 3,
      read: false
    },
  ]
  // const MessageArray = [
  //   {
  //     id: "1",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "kenta_gg",
  //     text: "このクリップめっちゃ良かったです！感度の詳細設定って公開されてますか？",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(), // 10分前
  //     unread: 3,
  //     read: false
  //   },
  //   {
  //     id: "2",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "yamada_apex",
  //     text: "今日の夜21時くらいから、スクリムのスクアッドあと1人空いてるんですけどどうですか？",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(), // 45分前
  //     unread: 1,
  //     read: false
  //   },
  //   {
  //     id: "3",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "satou_dbd",
  //     text: "了解です！じゃあまたタイミング合うときにいつでも誘ってください〜！✨",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(), // 3時間前
  //     unread: 0,
  //     read: true
  //   },
  //   {
  //     id: "4",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "taka_stream",
  //     text: "新しく作ったキル集動画のURL送りますね！アドバイスいただけると嬉しいです！",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(), // 6時間前
  //     unread: 1,
  //     read: false
  //   },
  //   {
  //     id: "5",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "fps_charlie",
  //     text: "Hey! That clip was awesome. Can I feature this on my translation channel?",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(), // 18時間前
  //     unread: 0,
  //     read: true
  //   },
  //   {
  //     id: "6",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "neon_vlog",
  //     text: "初配信お疲れ様でした！すごく緊張してたみたいですけど、楽しかったです！🔰",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 28).toISOString(), // 1日前
  //     unread: 0,
  //     read: true
  //   },
  //   {
  //     id: "7",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "game_joshi_a",
  //     text: "例のデバイスの件、Amazonのセールでかなり安くなってましたよ！一応共有です！",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 50).toISOString(), // 2日前
  //     unread: 0,
  //     read: true
  //   },
  //   {
  //     id: "8",
  //     userAvatar: "https://picsum.photos/200/300",
  //     userName: "tournament_info",
  //     text: "【公式通知】今週末開催のコミュニティカップに関するマッチング表が確定しました。",
  //     createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3日前
  //     unread: 5,
  //     read: false
  //   },
  // ]

export default function Message() {

  const [isActive, setIsActive] = useState<"all" | "follow" | "group">('all')
  const { setScreen } = useScreen()
  const [inputField, setInputField] = useState<string>("")

  const filterContents = useMemo(() => {
    return MessageArray.filter((item) => 
      item.text.toLowerCase().includes(inputField.toLowerCase())
    )
  }, [inputField])

  return (
    <div className={styles.root}>

      <div className="wrapper">

        <div className='inner'>

          <HeaderBg />  

          <PageHeader title="メッセージ" variant="message" handleSubmit={() => setScreen("createMessage")} />

          <SearchFormWrapper>
            <SearchForm
              inputField={inputField}
              setInputField={setInputField}
              placeholder="テキストで検索する"
            />
          </SearchFormWrapper>

          <Tab tabArray={tabArray} isActive={isActive} setIsActive={setIsActive} />

            <ListFlexWrapper>
              {filterContents.map((user) => {

              const cardData = {
                id: user.id,
                createdAt: user.createdAt,
                unread: user.unread,
                read: user.read,
                variant: "comment" as const,
                sender: {
                  userId: user.userName, 
                  userName: user.userName,  
                  avatarSrc: user.userAvatar,
                  email: "",
                  plan: "Standard" as const, 
                  followers: [],
                  following: [],
                  coverSrc: "",
                  selfIntroduction: "",
                  tags: ""
                },
                commentText: user.text
              }

                return (
                  <ListItemCard 
                  key={user.id}
                  mode='message' 
                  data={cardData} />
                )
              })}
            </ListFlexWrapper>

          <BottomNav />
          
        </div>

      </div>


    </div>
  )
}