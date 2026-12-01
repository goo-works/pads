"use client";
import { useState } from 'react'
import VideoCard from '@/components/VideoCard/VideoCard'
import Tab from '@/components/Tab/Tab'
import BottomNav from '@/components/BottomNav/BottomNav'
import HeaderBg from '@/components/HeaderBg/HeaderBg'
import styles from '@/screens/Home/Home.module.css'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import CardFlexWrapper from '@/components/CardFlexWrapper/CardFlexWrapper'
import { usePost } from '@/context/PostContext/PostContext'
import BottomComment from '@/components/BottomComment/BottomComment'

const tabArray = [
  {
    id: 1,
    name: "おすすめ",
    variant: "recommend"
  },
  {
    id: 2,
    name: "フォロー",
    variant: "follow"
  },
  {
    id: 3,
    name: "人気",
    variant: "popular"
  },
] as const

export default function Home() {

  const { posts } = usePost()
  const [isActive, setIsActive] = useState<"recommend" | "follow" | "popular">('recommend')
  const { setScreen } = useScreen()
  const [isOpenComment, setIsOpenComment] = useState<boolean>(false)
  const [activePostId, setActivePostId] = useState<string | null>(null)

  return (
    <div className={styles.root}>


      <div className='wrapper'>

        <div className='inner'>

          <HeaderBg />

          <header className={styles.header}>
            <h2 className={styles.headerTitle}>Discover</h2>
            <button 
            className={styles.headerSearch} 
            onClick={() => setScreen('search')}
            ><img src="/assets/icon/search.svg" alt="" /></button>
          </header>

          <Tab tabArray={tabArray} isActive={isActive} setIsActive={setIsActive} />

            
           <CardFlexWrapper 
            isOpenComment={isOpenComment} 
            setIsOpenComment={setIsOpenComment}
            activePostId={activePostId} 
          >
            {posts.map((post) => (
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
  )
}