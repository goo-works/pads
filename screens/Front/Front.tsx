import Button from '@/components/Button/Button';
import LoadingScreen from '@/components/LoadingScreen/LoadingScreen';
import styles from '@/screens/Front/Front.module.css';

export default function Front() {
  return ( 

    <div className={styles.root}>

      <div className={`${styles.bg} unselectable`}>

        <div className={`${styles.dots} ${styles.dotsTopLeft}`}></div>
        <div className={`${styles.dots} ${styles.dotsTopRight}`}></div>
        <div className={`${styles.dots} ${styles.dotsBottomLeft}`}></div>
        <div className={`${styles.dots} ${styles.dotsBottomRight}`}></div>

        <div className={styles.grid}>
          <div></div>
        </div>

      </div>

      <div className={`${styles.bgText} unselectable`}>
        <div className={styles.topLeft}>
          <p>GAME CLIP<br />SHARE<br />COMMUNITY
          </p>
        </div>
        <div className={styles.topRight}>
          <p>PLAY</p>
        </div>
        <div className={styles.BottomLeft}>
          <p>SHARE<br />YOUR GAME<br />MOMENT</p>
        </div>
        <div className={styles.BottomRight}>
          <p>PADS<br />GAME CLIP SHARE</p>
        </div>
      </div>

      <div className={`${styles.horizontal}`}>

        <div className={styles.top}>
          <div className={styles.track}>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>
          <img src="/assets/horizontal/horizontal01.svg" draggable="false"/>

          </div>
        </div>

        <div className={styles.bottom}>
            <div className={styles.track}>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            <img src="/assets/horizontal/horizontal02.svg" draggable="false"/>
            </div>
        </div>

      </div>

      <div className={styles.square}>
        <div className={styles.ripple1}></div>
        <div className={styles.ripple2}></div>
      </div>


      <div className={styles.circle}></div>

      <div className={styles.progress}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={styles.threeLine}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      <div className={`${styles.logoWrapper} unselectable`}>

        <div className={styles.logo}>
          <img src="/assets/logo/logo.svg" alt="PADS ロゴ" draggable="false" />
        </div>

        <div className={styles.textLogo}>
          <img src="/assets/logo/text-logo.svg" alt="PADS" draggable="false" />
          <p>-パッズ-</p>
        </div>

        <h2>お気に入りのゲームのクリップを<br />共有しよう！</h2>

      </div>

      <div className={`${styles.buttonWrapper}`}>
        <Button variant="default" screen="select">PADSでクリップを投稿する</Button>
        <Button variant="guest" screen="home">ゲストでクリップを確認する</Button>
      </div>


    </div>
  )
}