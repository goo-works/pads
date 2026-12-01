"use client";
import { useState } from 'react'
import { useScreen } from '@/context/ScreenContext/ScreenContext'
import { useUser } from '@/context/UserContext/UserContext'
import PageHeader from '@/components/PageHeader/PageHeader'
import HeaderBg from '@/components/HeaderBg/HeaderBg'
import Button from '@/components/Button/Button'
import ListItemCard from '@/components/ListItemCard/ListItemCard' // 💡 共通カードを使用
import ListFlexWrapper from '@/components/ListFlexWrapper/ListFlexWrapper' // 💡 共通ラッパーを使用
import styles from '@/screens/CreateMessage/CreateMessage.module.css'
import type { User } from '@/types/user'
import { DummyFollowingUsers, DummyFollowersUsers } from '@/utils/dummyData/dummyData'

export default function CreateMessage() {
  const { setScreen } = useScreen()
  const { currentUser, toggleFollowUser } = useUser() 

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedUser, setSelectedUser] = useState<User | null>(null)
  const [messageText, setMessageText] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const baseUsers = [...DummyFollowingUsers, ...DummyFollowersUsers].filter(
    (user, index, self) => self.findIndex((u) => u.userId === user.userId) === index
  )

  const filteredUsers = baseUsers.filter((user) => {
    const query = searchQuery.toLowerCase().trim()
    if (!query) return true 
    return (
      user.userName.toLowerCase().includes(query) ||
      user.userId.toLowerCase().includes(query)
    )
  })

  const handleSendMessage = async () => {
    if (!selectedUser) {
      setError("送信相手を選択してください")
      return
    }
    if (!messageText.trim()) {
      setError("メッセージを入力してください")
      return
    }

    try {
      setLoading(true)
      setError("")

      console.log(`【DM送信】宛先: ${selectedUser.userName} (${selectedUser.userId})`)
      console.log(`【DM本文】: ${messageText}`)

      setScreen("message")
    } catch (err) {
      console.error(err)
      setError("送信に失敗しました。もう一度お試しください。")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.root}>
      <div className="inner">
        <HeaderBg />

        <PageHeader
          title="新規メッセージ"
          variant="post" 
          handleSubmit={handleSendMessage}
        />

        {error && <div className={styles.errorText}>{error}</div>}

        <div className={styles.content}>
          
          <div className={styles.toSection}>
            <span className={styles.toLabel}>宛先:</span>
            
            <div className={styles.toContainer}>
              {selectedUser && (
                <span className={styles.selectedUserBadge}>
                  {selectedUser.userName}
                  <button 
                    type="button" 
                    className={styles.removeUserBtn} 
                    onClick={() => {
                      setSelectedUser(null)
                      setMessageText("") 
                    }}
                  >
                    ×
                  </button>
                </span>
              )}
              
              {!selectedUser && (
                <input
                  type="text"
                  placeholder="検索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className={styles.searchInput}
                />
              )}
            </div>
          </div>

          {!selectedUser && (
            <div className={styles.section}>
              <h3 className={styles.sectionTitle}>
                {searchQuery ? "検索結果" : "おすすめ"}
              </h3>
              
              <div className={styles.scrollListWrapper}>
                <ListFlexWrapper>
                  {filteredUsers.length === 0 ? (
                    <p className={styles.emptyText}>ユーザーが見つかりません。</p>
                  ) : (
                    filteredUsers.map((user, index) => {
                      const isFollowingThisUser = currentUser?.following.includes(user.userId) || false

                      return (
                        <div 
                          key={user.userId} 
                          onClick={() => {
                            setSelectedUser(user)
                            setError("")
                          }}
                          style={{ cursor: 'pointer' }}
                        >
                          <ListItemCard
                            mode="follow"
                            data={{
                              id: user.userId,
                              createdAt: "",
                              unread: 0,
                              read: true,
                              variant: "follow",
                              sender: user,
                              isFollowing: isFollowingThisUser,
                              onFollowToggle: () => {
                                if (currentUser?.userId) {
                                  toggleFollowUser(user.userId, currentUser.userId);
                                }
                              },
                            }}
                          />
                        </div>
                      )
                    })
                  )}
                </ListFlexWrapper>
              </div>
            </div>
          )}

          {selectedUser && (
            <div className={styles.section}>
              <div className={styles.textareaWrapper}>
                <textarea
                  placeholder={`${selectedUser.userName} さんにメッセージを送信...`}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  maxLength={200}
                  disabled={loading}
                />
                <div className={styles.characterCount}>
                  {messageText.length}/200
                </div>
              </div>
            </div>
          )}

          <div className={styles.actions}>
            <Button
              type="button"
              variant="cancel"
              size="large"
              onClick={() => setScreen("message")}
              disabled={loading}
            >
              キャンセル
            </Button>
          </div>

        </div>
      </div>
    </div>
  )
}
