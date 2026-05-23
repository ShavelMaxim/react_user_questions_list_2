import styles from "./Footer.module.css";
import yeahub from "../../../public/assets/yeahub.png";
import socialIcons from "../../../public/assets/social-icons.png";

export default function Footer() {
  return (
    <div className={styles.footerWrapper}>
      <div className={styles.footer}>
        <div className={styles.footerTitle}>
          <img src={yeahub} alt="yeahub" />
        </div>
        <div className={styles.footerDescription}>
          Выбери каким будет IT завтра, вместе с нами
        </div>
        <div className={styles.footerInfo}>
          YeaHub — это полностью открытый проект, призванный объединить и
          улучшить IT-сферу. Наш исходный код доступен для просмотра на GitHub.
          Дизайн проекта также открыт для ознакомления в Figma.
        </div>
        <div className={styles.footerLinks}>
          <div className={styles.footerCoperation}>
            <div>
              <span>© 2026 YeaHub</span>
              <span>Документы</span>
            </div>
            <div>
              <span>Ищите нас и в других соцсетях @yeahub_it</span>
              <img src={socialIcons} alt="social-icons" />
            </div>
          </div>
          <div className={styles.socialsLinks}></div>
        </div>
      </div>
    </div>
  );
}
