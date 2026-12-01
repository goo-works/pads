import type { TabItem } from '@/components/Tab/type'
import styles from '@/components/Tab/Tab.module.css'

type TabProps<T extends string> = {
  tabArray: readonly TabItem<T>[] 
  isActive: T
  setIsActive:  React.Dispatch<React.SetStateAction<T>>;
}

export default function Tab<T extends string>({ tabArray, isActive, setIsActive }: TabProps<T>) {
  return (
    <div className={styles.tab}>
      <ul>
        {tabArray.map((tab, index) => (
          <li 
            key={tab.id} 
            className={`${tab.variant === isActive ? styles.isActive : ""}`} 
            style={{width: `${100 / tabArray.length}%`, textWrap: 'nowrap'}}
            onClick={() => setIsActive(tab.variant)}
          >
            {tab.name}
          </li>
        ))}
      </ul>
    </div>
  )
}