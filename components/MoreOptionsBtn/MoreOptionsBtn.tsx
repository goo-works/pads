import styles from '@/components/MoreOptionsBtn/MoreOptionsBtn.module.css'

export type MenuListType = {
  id: number
  text: string
  action: () => void
}

type MoreOptionsBtnProps = {
  menuList: MenuListType[]
  isMenu: boolean
  setIsMenu: React.Dispatch<React.SetStateAction<boolean>>
}

export default function MoreOptionsBtn( {menuList, isMenu, setIsMenu} : MoreOptionsBtnProps ) {


  return (
    <>
    {isMenu && (
      <>
        <div className={styles.popupMenu}>

            {menuList.map((menu) => (

              <button 
              key={menu.id}
              className={`${styles.menuButton} ${styles.primaryButton} ${styles.borderBottom}`} 
              onClick={menu.action}
              >
                {menu.text}
              </button>
              
            ))}

        </div>
      </>
      )}
    </>
  )
}