import styles from "@/components/MoreOptionsBtn/MoreOptionsBtn.module.css";

export type MenuListType = {
  id: number;
  text: string;
  action: () => void;
};

type MoreOptionsBtnProps = {
  menuList: MenuListType[];
  isMenu: boolean;
  setIsMenu: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function MoreOptionsBtn({
  menuList,
  isMenu,
  setIsMenu,
}: MoreOptionsBtnProps) {
  return (
    <>
      {isMenu && (
        <>
          <div
            className={styles.overlay}
            onClick={() => setIsMenu(false)}
          />

          <div className={styles.popupMenu}>
            {menuList.map((menu) => (
              <button
                key={menu.id}
                type="button"
                className={`${styles.menuButton} ${styles.primaryButton} ${styles.borderBottom}`}
                onClick={() => {
                  menu.action();
                  setIsMenu(false);
                }}
              >
                {menu.text}
              </button>
            ))}
          </div>
        </>
      )}
    </>
  );
}
